/**
 * Authentication Utilities - Optimized
 * 
 * High-performance authentication with:
 * - In-memory token caching
 * - Proactive token refresh
 * - Request queuing for auth failures
 * - Retry logic with exponential backoff
 * - Session state optimization
 */

import { supabase } from './supabase';
import type { Session } from '@supabase/supabase-js';

// Token cache with expiration tracking
interface TokenCache {
  token: string;
  expiresAt: number;
  refreshPromise: Promise<string | null> | null;
}

// Request queue for handling auth failures
interface QueuedRequest {
  resolve: (token: string | null) => void;
  reject: (error: Error) => void;
  timestamp: number;
}

class AuthManager {
  private tokenCache: TokenCache | null = null;
  private sessionCache: Session | null = null;
  private refreshPromise: Promise<string | null> | null = null;
  private requestQueue: QueuedRequest[] = [];
  private isRefreshing = false;
  private readonly TOKEN_REFRESH_THRESHOLD = 5 * 60 * 1000; // Refresh 5 minutes before expiry
  private readonly CACHE_TTL = 60 * 1000; // Cache for 1 minute
  private readonly MAX_RETRIES = 3;
  private readonly INITIAL_RETRY_DELAY = 1000; // 1 second

  /**
   * Get the current session's access token with caching
   */
  async getAuthToken(forceRefresh = false): Promise<string | null> {
    // Return cached token if valid and not forcing refresh
    if (!forceRefresh && this.tokenCache && Date.now() < this.tokenCache.expiresAt) {
      return this.tokenCache.token;
    }

    // If already refreshing, wait for that promise
    if (this.refreshPromise) {
      return this.refreshPromise;
    }

    // Get session from Supabase
    const { data: { session }, error } = await supabase.auth.getSession();
    
    if (error || !session) {
      this.clearCache();
      return null;
    }

    // Update session cache
    this.sessionCache = session;

    // Check if token needs refresh
    const expiresAt = session.expires_at ? session.expires_at * 1000 : Date.now() + 3600000;
    const timeUntilExpiry = expiresAt - Date.now();

    if (timeUntilExpiry < this.TOKEN_REFRESH_THRESHOLD) {
      // Token is close to expiry, refresh proactively
      return this.refreshTokenProactively();
    }

    // Cache the token
    this.tokenCache = {
      token: session.access_token,
      expiresAt: expiresAt - this.TOKEN_REFRESH_THRESHOLD, // Cache until refresh threshold
      refreshPromise: null,
    };

    return session.access_token;
  }

  /**
   * Proactively refresh token before it expires
   */
  private async refreshTokenProactively(): Promise<string | null> {
    if (this.isRefreshing && this.refreshPromise) {
      return this.refreshPromise;
    }

    this.isRefreshing = true;
    this.refreshPromise = (async () => {
      try {
        const { data: { session }, error } = await supabase.auth.refreshSession();

        // Handle refresh token errors gracefully
        if (error) {
          // Check for specific refresh token errors
          const isRefreshTokenError = 
            error.message?.includes('Invalid Refresh Token') ||
            error.message?.includes('Refresh Token Not Found') ||
            error.message?.includes('refresh_token_not_found') ||
            error.status === 401;

          if (isRefreshTokenError) {
            // Invalid refresh token - clear session and localStorage
            console.warn('Refresh token invalid or expired, clearing session:', error.message);
            try {
              // Clear Supabase session from localStorage
              await supabase.auth.signOut({ scope: 'local' });
            } catch (signOutError) {
              // Ignore signOut errors, just clear our cache
              console.warn('Error during signOut:', signOutError);
            }
            this.clearCache();
            this.processRequestQueue(null, new Error('Session expired. Please sign in again.'));
            return null;
          }

          // Other errors - just clear cache
          console.warn('Session refresh error:', error.message);
          this.clearCache();
          return null;
        }

        if (!session) {
          this.clearCache();
          return null;
        }

        // Update caches
        this.sessionCache = session;
        const expiresAt = session.expires_at ? session.expires_at * 1000 : Date.now() + 3600000;
        
        this.tokenCache = {
          token: session.access_token,
          expiresAt: expiresAt - this.TOKEN_REFRESH_THRESHOLD,
          refreshPromise: null,
        };

        // Process queued requests
        this.processRequestQueue(session.access_token);

        return session.access_token;
      } catch (error: any) {
        // Handle unexpected errors
        const errorMessage = error?.message || 'Unknown error during token refresh';
        const isRefreshTokenError = 
          errorMessage.includes('Invalid Refresh Token') ||
          errorMessage.includes('Refresh Token Not Found') ||
          errorMessage.includes('refresh_token_not_found');

        if (isRefreshTokenError) {
          // Try to clear session
          try {
            await supabase.auth.signOut({ scope: 'local' });
          } catch {
            // Ignore errors
          }
        }

        this.clearCache();
        this.processRequestQueue(null, new Error(errorMessage));
        return null;
      } finally {
        this.isRefreshing = false;
        this.refreshPromise = null;
      }
    })();

    return this.refreshPromise;
  }

  /**
   * Process queued requests after token refresh
   */
  private processRequestQueue(token: string | null, error?: Error): void {
    const queue = [...this.requestQueue];
    this.requestQueue = [];

    queue.forEach(({ resolve, reject }) => {
      if (error) {
        reject(error);
      } else {
        resolve(token);
      }
    });
  }

  /**
   * Clear all caches
   */
  clearCache(): void {
    this.tokenCache = null;
    this.sessionCache = null;
    this.refreshPromise = null;
    this.isRefreshing = false;
  }

  /**
   * Get cached session (synchronous)
   */
  getCachedSession(): Session | null {
    return this.sessionCache;
  }

  /**
   * Update session cache
   */
  updateSessionCache(session: Session | null): void {
    this.sessionCache = session;
    if (session) {
      const expiresAt = session.expires_at ? session.expires_at * 1000 : Date.now() + 3600000;
      this.tokenCache = {
        token: session.access_token,
        expiresAt: expiresAt - this.TOKEN_REFRESH_THRESHOLD,
        refreshPromise: null,
      };
    } else {
      this.clearCache();
    }
  }
}

// Singleton instance
const authManager = new AuthManager();

/**
 * Get the current session's access token for API calls (optimized)
 */
export async function getAuthToken(forceRefresh = false): Promise<string | null> {
  return authManager.getAuthToken(forceRefresh);
}

/**
 * Make an authenticated fetch request with retry logic and error handling
 */
export async function authenticatedFetch(
  url: string,
  options: RequestInit = {},
  retryCount = 0
): Promise<Response> {
  const token = await getAuthToken();
  
  const headers = new Headers(options.headers);
  
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  
  // Set content type if not already set and body is provided
  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    // Handle 401 Unauthorized - token might be expired
    if (response.status === 401 && retryCount < authManager['MAX_RETRIES']) {
      // Clear cache and retry with fresh token
      authManager.clearCache();
      const newToken = await getAuthToken(true);
      
      if (newToken) {
        // Retry with new token
        headers.set('Authorization', `Bearer ${newToken}`);
        return authenticatedFetch(url, { ...options, headers }, retryCount + 1);
      } else {
        // Token refresh failed - return 401 response so caller can handle it
        // This might indicate the user needs to sign in again
        return response;
      }
    }

    // Handle 404 Not Found - provide better error context
    if (response.status === 404) {
      // Don't retry 404s, but log helpful information
      console.error('API endpoint not found (404):', {
        url,
        method: options.method || 'GET',
        message: 'The requested resource was not found. This may indicate the backend service is not running or the endpoint URL is incorrect.',
      });
    }

    return response;
  } catch (error) {
    // Network error - retry with exponential backoff
    if (retryCount < authManager['MAX_RETRIES']) {
      const delay = authManager['INITIAL_RETRY_DELAY'] * Math.pow(2, retryCount);
      await new Promise(resolve => setTimeout(resolve, delay));
      return authenticatedFetch(url, options, retryCount + 1);
    }
    throw error;
  }
}

/**
 * Check if user is authenticated (optimized with cache)
 */
export async function isAuthenticated(): Promise<boolean> {
  const session = authManager.getCachedSession();
  if (session && session.expires_at && session.expires_at * 1000 > Date.now()) {
    return true;
  }
  
  const token = await getAuthToken();
  return token !== null;
}

/**
 * Get current session (optimized)
 */
export async function getSession(): Promise<Session | null> {
  const cached = authManager.getCachedSession();
  if (cached && cached.expires_at && cached.expires_at * 1000 > Date.now()) {
    return cached;
  }

  const { data: { session } } = await supabase.auth.getSession();
  if (session) {
    authManager.updateSessionCache(session);
  }
  return session;
}

/**
 * Clear auth cache (useful for logout)
 */
export function clearAuthCache(): void {
  authManager.clearCache();
}

/**
 * Update session cache (called from AuthContext)
 */
export function updateAuthSession(session: Session | null): void {
  authManager.updateSessionCache(session);
}
