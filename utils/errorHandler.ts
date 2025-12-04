/**
 * Error Handling Utilities
 * 
 * Provides centralized error handling, retry logic, and error classification
 */

export interface ErrorContext {
  operation: string;
  component?: string;
  userId?: string;
  metadata?: Record<string, unknown>;
}

export interface RetryOptions {
  maxRetries?: number;
  initialDelay?: number;
  maxDelay?: number;
  backoffMultiplier?: number;
  retryable?: (error: Error) => boolean;
}

export class AppError extends Error {
  constructor(
    message: string,
    public code: string,
    public statusCode?: number,
    public context?: ErrorContext,
    public originalError?: Error
  ) {
    super(message);
    this.name = 'AppError';
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

/**
 * Classify error types for better handling
 */
export function classifyError(error: unknown): {
  type: 'network' | 'auth' | 'validation' | 'server' | 'unknown';
  retryable: boolean;
  userMessage: string;
} {
  if (error instanceof AppError) {
    return {
      type: getErrorTypeFromCode(error.code),
      retryable: isRetryableError(error),
      userMessage: error.message,
    };
  }

  if (error instanceof Error) {
    const message = error.message.toLowerCase();

    // Network errors
    if (
      message.includes('failed to fetch') ||
      message.includes('networkerror') ||
      message.includes('network request failed') ||
      message.includes('load failed')
    ) {
      return {
        type: 'network',
        retryable: true,
        userMessage: 'Network connection error. Please check your internet connection and try again.',
      };
    }

    // Auth errors
    if (
      message.includes('unauthorized') ||
      message.includes('forbidden') ||
      message.includes('invalid credentials') ||
      message.includes('token')
    ) {
      return {
        type: 'auth',
        retryable: false,
        userMessage: 'Authentication error. Please sign in again.',
      };
    }

    // Server errors
    if (
      message.includes('500') ||
      message.includes('502') ||
      message.includes('503') ||
      message.includes('504') ||
      message.includes('internal server error')
    ) {
      return {
        type: 'server',
        retryable: true,
        userMessage: 'Server error. Please try again in a moment.',
      };
    }

    // Validation errors
    if (
      message.includes('validation') ||
      message.includes('invalid') ||
      message.includes('required') ||
      message.includes('format')
    ) {
      return {
        type: 'validation',
        retryable: false,
        userMessage: error.message,
      };
    }
  }

  return {
    type: 'unknown',
    retryable: false,
    userMessage: 'An unexpected error occurred. Please try again.',
  };
}

function getErrorTypeFromCode(code: string): 'network' | 'auth' | 'validation' | 'server' | 'unknown' {
  if (code.startsWith('NETWORK_')) return 'network';
  if (code.startsWith('AUTH_')) return 'auth';
  if (code.startsWith('VALIDATION_')) return 'validation';
  if (code.startsWith('SERVER_')) return 'server';
  return 'unknown';
}

function isRetryableError(error: AppError): boolean {
  const retryableCodes = [
    'NETWORK_ERROR',
    'SERVER_ERROR',
    'TIMEOUT',
    'RATE_LIMIT',
  ];

  const retryableStatusCodes = [500, 502, 503, 504, 408, 429];

  return (
    retryableCodes.includes(error.code) ||
    (error.statusCode !== undefined && retryableStatusCodes.includes(error.statusCode))
  );
}

/**
 * Retry a function with exponential backoff
 */
export async function withRetry<T>(
  fn: () => Promise<T>,
  options: RetryOptions = {}
): Promise<T> {
  const {
    maxRetries = 3,
    initialDelay = 1000,
    maxDelay = 10000,
    backoffMultiplier = 2,
    retryable = () => true,
  } = options;

  let lastError: Error | null = null;
  let delay = initialDelay;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));

      // Don't retry if error is not retryable
      if (!retryable(lastError)) {
        throw lastError;
      }

      // Don't retry on last attempt
      if (attempt === maxRetries) {
        break;
      }

      // Wait before retrying
      await new Promise((resolve) => setTimeout(resolve, delay));

      // Increase delay for next retry (exponential backoff)
      delay = Math.min(delay * backoffMultiplier, maxDelay);
    }
  }

  throw lastError || new Error('Retry failed');
}

/**
 * Wrap async functions with error handling
 */
export function withErrorHandling<T extends (...args: any[]) => Promise<any>>(
  fn: T,
  context?: ErrorContext
): T {
  return (async (...args: Parameters<T>) => {
    try {
      return await fn(...args);
    } catch (error) {
      const classified = classifyError(error);
      
      // Log error
      console.error('Error in operation:', {
        context,
        error,
        classification: classified,
      });

      // Re-throw as AppError if not already
      if (error instanceof AppError) {
        throw error;
      }

      throw new AppError(
        classified.userMessage,
        `${classified.type.toUpperCase()}_ERROR`,
        undefined,
        context,
        error instanceof Error ? error : undefined
      );
    }
  }) as T;
}

/**
 * Create a retryable wrapper for Supabase operations
 * Follows Supabase best practices:
 * - Max 3 retries (prevents connection pool exhaustion)
 * - Only retries network errors (520, 502, 503, 504)
 * - Never retries auth errors (invalid credentials, etc.)
 * - Exponential backoff with max delay
 */
export function createRetryableSupabaseOperation<T>(
  operation: () => Promise<T>,
  context?: ErrorContext
): Promise<T> {
  return withRetry(
    () => withErrorHandling(operation, context)(),
    {
      maxRetries: 3, // Supabase recommendation: max 3 retries
      initialDelay: 1000, // 1 second initial delay
      maxDelay: 10000, // Max 10 seconds between retries
      backoffMultiplier: 2, // Exponential backoff
      retryable: (error) => {
        const classified = classifyError(error);
        // Only retry network/server errors, never auth errors
        // This prevents infinite retries and follows Supabase best practices
        return (
          classified.retryable && 
          classified.type !== 'auth' && 
          classified.type !== 'validation'
        );
      },
    }
  );
}

/**
 * Handle Supabase errors specifically
 */
export function handleSupabaseError(error: unknown, operation: string): AppError {
  if (error instanceof AppError) {
    return error;
  }

  if (error instanceof Error) {
    const message = error.message.toLowerCase();

    // Database errors
    if (message.includes('relation') && message.includes('does not exist')) {
      return new AppError(
        'Database configuration error. Please contact support.',
        'SERVER_DATABASE_ERROR',
        500,
        { operation },
        error
      );
    }

    // Connection errors
    if (message.includes('failed to fetch') || message.includes('network')) {
      return new AppError(
        'Unable to connect to the service. Please check your internet connection.',
        'NETWORK_ERROR',
        undefined,
        { operation },
        error
      );
    }

    // Auth errors
    if (message.includes('invalid') && message.includes('credentials')) {
      return new AppError(
        'Invalid email or password.',
        'AUTH_INVALID_CREDENTIALS',
        401,
        { operation },
        error
      );
    }

    // Generic error
    return new AppError(
      error.message || 'An error occurred',
      'UNKNOWN_ERROR',
      undefined,
      { operation },
      error
    );
  }

  return new AppError(
    'An unexpected error occurred',
    'UNKNOWN_ERROR',
    undefined,
    { operation }
  );
}

