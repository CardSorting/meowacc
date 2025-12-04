/**
 * API Helper Utilities
 * 
 * Defensive utilities for making API calls with:
 * - Safe JSON parsing with content-type checking
 * - Response structure validation
 * - API URL validation
 * - Network error detection
 * - Request/response logging
 */

export interface SafeJsonParseResult<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  contentType?: string;
  rawText?: string;
}

/**
 * Safely parse a Response as JSON, handling HTML and other non-JSON responses
 */
export async function safeJsonParse<T = any>(
  response: Response,
  options: {
    logErrors?: boolean;
    expectedContentType?: string;
  } = {}
): Promise<SafeJsonParseResult<T>> {
  const { logErrors = true, expectedContentType = 'application/json' } = options;
  
  // Check Content-Type header first
  const contentType = response.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json') || 
                 contentType.includes('application/vnd.api+json');
  
  // Read response body once (can only be read once)
  let text: string;
  try {
    text = await response.text();
  } catch (readError) {
    const errorMessage = readError instanceof Error ? readError.message : 'Unknown error';
    
    if (logErrors) {
      console.error('Failed to read response body:', {
        error: errorMessage,
        status: response.status,
        statusText: response.statusText,
        url: response.url,
      });
    }
    
    return {
      success: false,
      error: `Failed to read response body: ${errorMessage}`,
      contentType,
    };
  }
  
  // If content-type indicates non-JSON, return early
  if (!isJson) {
    const preview = text.substring(0, 200);
    
    // Detect HTML error pages
    const isHtml = text.trim().startsWith('<!DOCTYPE') || 
                   text.trim().startsWith('<html') ||
                   text.trim().startsWith('<?xml');
    
    if (logErrors) {
      console.error('Response is not JSON:', {
        contentType,
        expectedContentType,
        status: response.status,
        statusText: response.statusText,
        url: response.url,
        isHtml,
        preview,
      });
    }
    
    return {
      success: false,
      error: isHtml 
        ? `Server returned HTML instead of JSON (${response.status}). The API may be unavailable or returning an error page.`
        : `Expected JSON but received ${contentType || 'unknown content type'}`,
      contentType,
      rawText: text,
    };
  }
  
  // Try to parse as JSON
  try {
    const data = JSON.parse(text);
    
    return {
      success: true,
      data: data as T,
      contentType,
    };
  } catch (parseError) {
    // JSON parsing failed even though content-type said JSON
    const errorMessage = parseError instanceof Error ? parseError.message : 'Unknown parsing error';
    
    if (logErrors) {
      console.error('JSON parsing failed despite JSON content-type:', {
        error: errorMessage,
        contentType,
        status: response.status,
        statusText: response.statusText,
        url: response.url,
        preview: text.substring(0, 200),
      });
    }
    
    return {
      success: false,
      error: `Failed to parse JSON: ${errorMessage}`,
      contentType,
      rawText: text,
    };
  }
}

/**
 * Validate API URL format and accessibility
 */
export function validateApiUrl(url: string): {
  valid: boolean;
  error?: string;
  normalized?: string;
} {
  if (!url) {
    return { valid: false, error: 'API URL is not set' };
  }
  
  try {
    const urlObj = new URL(url);
    
    // Check protocol
    if (!['http:', 'https:'].includes(urlObj.protocol)) {
      return { valid: false, error: `Invalid protocol: ${urlObj.protocol}. Must be http or https.` };
    }
    
    // Normalize URL (remove trailing slash)
    const normalized = urlObj.toString().replace(/\/$/, '');
    
    return { valid: true, normalized };
  } catch (error) {
    return { 
      valid: false, 
      error: `Invalid URL format: ${error instanceof Error ? error.message : 'Unknown error'}` 
    };
  }
}

/**
 * Check if an error is a network error (not a server error)
 */
export function isNetworkError(error: unknown): boolean {
  if (error instanceof TypeError) {
    // Fetch API throws TypeError for network errors
    return error.message.includes('fetch') || 
           error.message.includes('network') ||
           error.message.includes('Failed to fetch');
  }
  
  if (error instanceof Error) {
    return error.name === 'NetworkError' || 
           error.message.includes('network') ||
           error.message.includes('ECONNREFUSED') ||
           error.message.includes('ENOTFOUND');
  }
  
  return false;
}

/**
 * Check if a response indicates a server error (5xx)
 */
export function isServerError(response: Response): boolean {
  return response.status >= 500 && response.status < 600;
}

/**
 * Check if a response indicates a client error (4xx)
 */
export function isClientError(response: Response): boolean {
  return response.status >= 400 && response.status < 500;
}

/**
 * Validate response structure against expected shape
 */
export function validateResponseStructure<T>(
  data: unknown,
  validator: (data: unknown) => data is T,
  errorMessage = 'Response structure validation failed'
): { valid: boolean; data?: T; error?: string } {
  if (validator(data)) {
    return { valid: true, data };
  }
  
  return {
    valid: false,
    error: errorMessage,
  };
}

/**
 * Create a response validator for common API response shapes
 */
export function createResponseValidator<T extends Record<string, any>>(
  requiredFields: (keyof T)[]
): (data: unknown) => data is T {
  return (data: unknown): data is T => {
    if (!data || typeof data !== 'object') {
      return false;
    }
    
    for (const field of requiredFields) {
      if (!(field in data)) {
        return false;
      }
    }
    
    return true;
  };
}

/**
 * Log API request/response for debugging (only in development)
 */
export function logApiCall(
  method: string,
  url: string,
  options?: {
    status?: number;
    error?: Error;
    duration?: number;
    requestBody?: unknown;
    responseBody?: unknown;
  }
): void {
  if (import.meta.env.DEV || import.meta.env.MODE === 'development') {
    const logData: Record<string, unknown> = {
      method,
      url,
      timestamp: new Date().toISOString(),
    };
    
    if (options?.status) {
      logData.status = options.status;
    }
    
    if (options?.error) {
      logData.error = {
        message: options.error.message,
        name: options.error.name,
      };
    }
    
    if (options?.duration !== undefined) {
      logData.duration = `${options.duration}ms`;
    }
    
    if (options?.requestBody) {
      // Truncate large request bodies
      const bodyStr = JSON.stringify(options.requestBody);
      logData.requestBody = bodyStr.length > 500 
        ? bodyStr.substring(0, 500) + '... (truncated)'
        : options.requestBody;
    }
    
    if (options?.responseBody) {
      // Truncate large response bodies
      const bodyStr = JSON.stringify(options.responseBody);
      logData.responseBody = bodyStr.length > 500 
        ? bodyStr.substring(0, 500) + '... (truncated)'
        : options.responseBody;
    }
    
    console.log('[API Call]', logData);
  }
}

/**
 * Enhanced fetch with defensive error handling
 */
export async function safeFetch(
  url: string,
  options: RequestInit = {},
  retryOptions: {
    maxRetries?: number;
    retryDelay?: number;
    retryableStatuses?: number[];
  } = {}
): Promise<Response> {
  const {
    maxRetries = 3,
    retryDelay = 1000,
    retryableStatuses = [408, 429, 500, 502, 503, 504],
  } = retryOptions;
  
  // Validate URL
  const urlValidation = validateApiUrl(url);
  if (!urlValidation.valid) {
    throw new Error(`Invalid API URL: ${urlValidation.error}`);
  }
  
  const normalizedUrl = urlValidation.normalized || url;
  const startTime = Date.now();
  
  let lastError: Error | null = null;
  
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      logApiCall(options.method || 'GET', normalizedUrl, {
        requestBody: options.body,
      });
      
      const response = await fetch(normalizedUrl, options);
      const duration = Date.now() - startTime;
      
      // Log response
      logApiCall(options.method || 'GET', normalizedUrl, {
        status: response.status,
        duration,
      });
      
      // Check if we should retry
      if (!response.ok && retryableStatuses.includes(response.status) && attempt < maxRetries) {
        const delay = retryDelay * Math.pow(2, attempt);
        console.warn(`Request failed with ${response.status}, retrying in ${delay}ms (attempt ${attempt + 1}/${maxRetries + 1})`);
        await new Promise(resolve => setTimeout(resolve, delay));
        continue;
      }
      
      return response;
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      
      // Check if it's a network error and we should retry
      if (isNetworkError(error) && attempt < maxRetries) {
        const delay = retryDelay * Math.pow(2, attempt);
        console.warn(`Network error, retrying in ${delay}ms (attempt ${attempt + 1}/${maxRetries + 1}):`, lastError.message);
        await new Promise(resolve => setTimeout(resolve, delay));
        continue;
      }
      
      // Log error
      logApiCall(options.method || 'GET', normalizedUrl, {
        error: lastError,
        duration: Date.now() - startTime,
      });
      
      // If this is the last attempt or not retryable, throw
      if (attempt === maxRetries || !isNetworkError(error)) {
        throw lastError;
      }
    }
  }
  
  // Should never reach here, but TypeScript needs it
  throw lastError || new Error('Request failed after all retries');
}

