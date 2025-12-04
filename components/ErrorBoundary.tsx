/**
 * Error Boundary Component
 * 
 * Catches React errors in component tree and displays a fallback UI.
 * Provides error reporting and recovery options.
 */

import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
  resetKeys?: Array<string | number>;
  resetOnPropsChange?: boolean;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
  errorCount: number;
}

export class ErrorBoundary extends Component<Props, State> {
  private resetTimeoutId: number | null = null;

  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      errorCount: 0,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log error details
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    
    // Update state with error info
    this.setState((prevState) => ({
      error,
      errorInfo,
      errorCount: prevState.errorCount + 1,
    }));

    // Call optional error handler
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }

    // Report to error tracking service (if configured)
    this.reportError(error, errorInfo);
  }

  componentDidUpdate(prevProps: Props) {
    const { resetKeys, resetOnPropsChange } = this.props;
    const { hasError } = this.state;

    // Reset error boundary if resetKeys changed
    if (hasError && resetKeys) {
      const hasResetKeyChanged = resetKeys.some(
        (key, index) => key !== prevProps.resetKeys?.[index]
      );

      if (hasResetKeyChanged) {
        this.resetErrorBoundary();
      }
    }

    // Reset on any prop change if enabled
    if (hasError && resetOnPropsChange && prevProps !== this.props) {
      this.resetErrorBoundary();
    }
  }

  componentWillUnmount() {
    if (this.resetTimeoutId) {
      clearTimeout(this.resetTimeoutId);
    }
  }

  private reportError = (error: Error, errorInfo: ErrorInfo) => {
    // In production, you might want to send this to an error tracking service
    // e.g., Sentry, LogRocket, etc.
    if (import.meta.env.PROD) {
      // Example: Send to error tracking service
      // errorTrackingService.captureException(error, { extra: errorInfo });
      
      // For now, just log to console with structured data
      const errorReport = {
        message: error.message,
        stack: error.stack,
        componentStack: errorInfo.componentStack,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        url: window.location.href,
      };
      
      console.error('Error Report:', errorReport);
    }
  };

  resetErrorBoundary = () => {
    if (this.resetTimeoutId) {
      clearTimeout(this.resetTimeoutId);
    }

    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
  };

  retryWithDelay = (delay: number = 1000) => {
    this.resetTimeoutId = window.setTimeout(() => {
      this.resetErrorBoundary();
    }, delay);
  };

  render() {
    if (this.state.hasError) {
      // Use custom fallback if provided
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Default error UI
      return (
        <ErrorFallback
          error={this.state.error}
          errorInfo={this.state.errorInfo}
          errorCount={this.state.errorCount}
          onReset={this.resetErrorBoundary}
          onRetry={() => this.retryWithDelay(1000)}
        />
      );
    }

    return this.props.children;
  }
}

/**
 * Default Error Fallback UI
 */
interface ErrorFallbackProps {
  error: Error | null;
  errorInfo: ErrorInfo | null;
  errorCount: number;
  onReset: () => void;
  onRetry: () => void;
}

function ErrorFallback({
  error,
  errorInfo,
  errorCount,
  onReset,
  onRetry,
}: ErrorFallbackProps) {
  const [showDetails, setShowDetails] = React.useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#008080] via-[#0080FF] to-[#8000FF] p-4">
      <div className="max-w-2xl w-full bg-win-gray border-2 border-black shadow-out p-6 font-gal">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-4xl">⚠️</span>
          <h1 className="text-2xl font-black text-black">Something went wrong</h1>
        </div>

        <div className="bg-red-100 border-2 border-red-600 p-4 mb-4">
          <p className="text-red-900 font-bold mb-2">
            {error?.message || 'An unexpected error occurred'}
          </p>
          {errorCount > 1 && (
            <p className="text-sm text-red-700">
              This error has occurred {errorCount} time(s)
            </p>
          )}
        </div>

        <div className="space-y-3 mb-4">
          <button
            onClick={onRetry}
            className="w-full font-pixel text-base px-6 py-3 bg-win-gray border-2 border-black shadow-out active:shadow-in active:translate-y-[1px] text-black hover:brightness-110 transition-all"
          >
            🔄 Try Again
          </button>

          <button
            onClick={onReset}
            className="w-full font-pixel text-base px-6 py-3 bg-blue-600 border-2 border-blue-800 shadow-out active:shadow-in active:translate-y-[1px] text-white hover:brightness-110 transition-all"
          >
            🔁 Reset Application
          </button>

          <button
            onClick={() => setShowDetails(!showDetails)}
            className="w-full font-pixel text-sm px-4 py-2 bg-gray-300 border-2 border-gray-500 shadow-out active:shadow-in active:translate-y-[1px] text-black hover:brightness-110 transition-all"
          >
            {showDetails ? '▼' : '▶'} {showDetails ? 'Hide' : 'Show'} Technical Details
          </button>
        </div>

        {showDetails && errorInfo && (
          <div className="mt-4 p-4 bg-gray-100 border-2 border-gray-400 overflow-auto max-h-64 text-xs font-mono">
            <div className="mb-2">
              <strong>Error Stack:</strong>
              <pre className="whitespace-pre-wrap text-red-800 mt-1">
                {error?.stack}
              </pre>
            </div>
            <div>
              <strong>Component Stack:</strong>
              <pre className="whitespace-pre-wrap text-gray-700 mt-1">
                {errorInfo.componentStack}
              </pre>
            </div>
          </div>
        )}

        <div className="mt-4 text-sm text-gray-600">
          <p>
            If this problem persists, please try refreshing the page or contact support.
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * HOC to wrap components with error boundary
 */
export function withErrorBoundary<P extends object>(
  Component: React.ComponentType<P>,
  errorBoundaryProps?: Omit<Props, 'children'>
) {
  const WrappedComponent = (props: P) => (
    <ErrorBoundary {...errorBoundaryProps}>
      <Component {...props} />
    </ErrorBoundary>
  );

  WrappedComponent.displayName = `withErrorBoundary(${Component.displayName || Component.name})`;

  return WrappedComponent;
}

