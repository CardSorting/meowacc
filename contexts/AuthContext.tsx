/**
 * Authentication Context
 * 
 * Provides authentication state and methods throughout the application.
 * Implements industry best practices:
 * - Centralized auth state management
 * - Automatic session refresh
 * - Loading states
 * - Error handling
 * - Type safety
 */

import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import { User, Session, AuthError } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import { updateAuthSession, clearAuthCache } from '../lib/auth';
import { createRetryableSupabaseOperation, handleSupabaseError, AppError, classifyError } from '../utils/errorHandler';

interface AuthContextType {
  // State
  user: User | null;
  session: Session | null;
  loading: boolean;
  initialized: boolean;
  isOnline: boolean;
  
  // Methods
  signIn: (email: string, password: string) => Promise<{ error: AuthError | null }>;
  signUp: (email: string, password: string) => Promise<{ error: AuthError | null }>;
  signInWithGitHub: () => Promise<{ error: AuthError | null }>;
  signInWithGoogle: () => Promise<{ error: AuthError | null }>;
  signOut: () => Promise<{ error: AuthError | null }>;
  resetPassword: (email: string) => Promise<{ error: AuthError | null }>;
  updatePassword: (newPassword: string) => Promise<{ error: AuthError | null }>;
  resendConfirmationEmail: (email: string) => Promise<{ error: AuthError | null }>;
  refreshSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [initialized, setInitialized] = useState<boolean>(false);
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const refreshIntervalRef = useRef<NodeJS.Timeout | null>(null);

  /**
   * Update session state and sync with auth manager
   */
  const updateSession = useCallback((newSession: Session | null) => {
    setSession(newSession);
    setUser(newSession?.user ?? null);
    updateAuthSession(newSession);
  }, []);

  /**
   * Proactive token refresh before expiration
   * Uses Supabase's built-in autoRefreshToken, but we schedule a manual refresh
   * 5 minutes before expiry as a safety net. Follows Supabase best practices:
   * - No infinite retries (relies on Supabase's built-in retry mechanism)
   * - Single attempt with error logging
   * - Session persists until actual expiration
   */
  useEffect(() => {
    if (!session || !session.expires_at) return;

    const expiresAt = session.expires_at * 1000;
    const refreshThreshold = 5 * 60 * 1000; // 5 minutes before expiry
    const timeUntilRefresh = expiresAt - Date.now() - refreshThreshold;

    // If already past threshold, refresh immediately (single attempt)
    if (timeUntilRefresh <= 0) {
      supabase.auth.refreshSession().then(({ data: { session: newSession }, error }) => {
        if (error) {
          // Check for refresh token errors
          const isRefreshTokenError = 
            error.message?.includes('Invalid Refresh Token') ||
            error.message?.includes('Refresh Token Not Found') ||
            error.message?.includes('refresh_token_not_found') ||
            error.status === 401;

          if (isRefreshTokenError) {
            // Invalid refresh token - clear session
            console.warn('Refresh token invalid during immediate refresh, clearing session:', error.message);
            try {
              supabase.auth.signOut({ scope: 'local' }).catch(() => {});
            } catch {
              // Ignore errors
            }
            updateSession(null);
            clearAuthCache();
            return;
          }

          // Log but don't retry - Supabase's autoRefreshToken will handle it
          console.warn('Session refresh failed (will retry automatically):', error.message);
          return;
        }
        if (newSession) {
          updateSession(newSession);
        }
      }).catch((err: any) => {
        // Handle refresh token errors
        const errorMessage = err?.message || 'Unknown error';
        const isRefreshTokenError = 
          errorMessage.includes('Invalid Refresh Token') ||
          errorMessage.includes('Refresh Token Not Found') ||
          errorMessage.includes('refresh_token_not_found');

        if (isRefreshTokenError) {
          try {
            supabase.auth.signOut({ scope: 'local' }).catch(() => {});
          } catch {
            // Ignore errors
          }
          updateSession(null);
          clearAuthCache();
          return;
        }

        // Log error but don't retry - Supabase handles retries internally
        console.error('Error refreshing session:', err);
      });
      return;
    }

    // Schedule single refresh attempt before expiration
    const timeoutId = setTimeout(() => {
      supabase.auth.refreshSession().then(({ data: { session: newSession }, error }) => {
        if (error) {
          // Check for refresh token errors
          const isRefreshTokenError = 
            error.message?.includes('Invalid Refresh Token') ||
            error.message?.includes('Refresh Token Not Found') ||
            error.message?.includes('refresh_token_not_found') ||
            error.status === 401;

          if (isRefreshTokenError) {
            // Invalid refresh token - clear session
            console.warn('Refresh token invalid during scheduled refresh, clearing session:', error.message);
            try {
              supabase.auth.signOut({ scope: 'local' }).catch(() => {});
            } catch {
              // Ignore errors
            }
            updateSession(null);
            clearAuthCache();
            return;
          }

          // Log but don't retry - Supabase's autoRefreshToken will handle it
          console.warn('Session refresh failed (will retry automatically):', error.message);
          return;
        }
        if (newSession) {
          updateSession(newSession);
        }
      }).catch((err: any) => {
        // Handle refresh token errors
        const errorMessage = err?.message || 'Unknown error';
        const isRefreshTokenError = 
          errorMessage.includes('Invalid Refresh Token') ||
          errorMessage.includes('Refresh Token Not Found') ||
          errorMessage.includes('refresh_token_not_found');

        if (isRefreshTokenError) {
          try {
            supabase.auth.signOut({ scope: 'local' }).catch(() => {});
          } catch {
            // Ignore errors
          }
          updateSession(null);
          clearAuthCache();
          return;
        }

        // Log error but don't retry - Supabase handles retries internally
        console.error('Error refreshing session:', err);
      });
    }, timeUntilRefresh);

    return () => clearTimeout(timeoutId);
  }, [session, updateSession]);

  /**
   * Monitor network status
   */
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  /**
   * Initialize auth state on mount
   * Follows Supabase best practices:
   * - Single attempt (no manual retries)
   * - Relies on Supabase's built-in retry mechanisms
   * - Handles offline state gracefully
   */
  useEffect(() => {
    let mounted = true;

    const initializeAuth = async () => {
      if (!mounted) return;

      try {
        // Don't attempt if offline
        if (!isOnline) {
          console.warn('Offline - skipping auth initialization');
          setLoading(false);
          setInitialized(true);
          return;
        }

        // Get initial session - this will trigger INITIAL_SESSION event in onAuthStateChange
        // The listener will handle setting initialized state
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (!mounted) return;
        
        if (error) {
          // Log error but don't retry manually - Supabase handles it
          console.error('Error getting initial session:', error);
          // If there's an error, we still need to mark as initialized
          setInitialized(true);
          setLoading(false);
        }
        
        // Note: onAuthStateChange will fire with INITIAL_SESSION event
        // and handle updating session and initialized state
        // We update here as a fallback, but the listener is the source of truth
        if (session) {
          updateSession(session);
        }
      } catch (err) {
        if (!mounted) return;
        console.error('Error initializing auth:', err);
        // On error, mark as initialized so app can continue
        setInitialized(true);
        setLoading(false);
      }
    };

    // Listen for auth state changes FIRST
    // This is the single source of truth for auth state per Supabase best practices
    // The listener must be set up before getSession() to catch INITIAL_SESSION event
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return;
      
      // Handle different auth events according to Supabase best practices
      switch (event) {
        case 'INITIAL_SESSION':
          // Initial session loaded - this happens on app startup
          updateSession(session);
          setLoading(false);
          setInitialized(true);
          break;
          
        case 'SIGNED_IN':
          // User successfully signed in - session is now available
          updateSession(session);
          setLoading(false);
          break;
          
        case 'SIGNED_OUT':
          // User signed out - clear session
          updateSession(null);
          clearAuthCache();
          setLoading(false);
          break;
          
        case 'TOKEN_REFRESHED':
          // Token was refreshed - update session with new tokens
          if (session) {
            updateSession(session);
          }
          break;
          
        case 'USER_UPDATED':
          // User metadata was updated - refresh session
          if (session) {
            updateSession(session);
          }
          break;
          
        case 'PASSWORD_RECOVERY':
          // Password recovery flow initiated
          updateSession(session);
          setLoading(false);
          break;
          
        default:
          // For any other events, update session if available
          updateSession(session);
          setLoading(false);
      }
    });

    // Initialize auth after listener is set up
    // This ensures INITIAL_SESSION event is caught by the listener
    initializeAuth();

    return () => {
      mounted = false;
      subscription.unsubscribe();
      if (refreshIntervalRef.current) {
        clearInterval(refreshIntervalRef.current);
      }
    };
  }, [updateSession, isOnline]);

  /**
   * Sign in with email and password
   * Includes retry logic for transient errors
   */
  const signIn = useCallback(async (email: string, password: string) => {
    setLoading(true);
    try {
      // Use retryable operation wrapper for better error handling
      const result = await createRetryableSupabaseOperation(
        async () => {
          const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
          });

          if (error) {
            // Convert Supabase error to AppError for better handling
            throw handleSupabaseError(error, 'signIn');
          }

          return data;
        },
        { operation: 'signIn', component: 'AuthContext' }
      );

      // According to Supabase best practices, we should rely on onAuthStateChange
      // to update the session state. The listener will fire with 'SIGNED_IN' event.
      // However, we can update immediately for better UX, and the listener will
      // ensure consistency if there's any timing issue.
      if (result.session) {
        updateSession(result.session);
      }
      // Note: onAuthStateChange will fire with 'SIGNED_IN' event and update state
      // This ensures state consistency even if there are timing issues

      return { error: null };
    } catch (err) {
      // Handle errors with proper classification
      const appError = err instanceof AppError 
        ? err 
        : handleSupabaseError(err, 'signIn');

      // Extract status code from original error if available (for Supabase AuthApiError)
      let statusCode = appError.statusCode;
      if (!statusCode && err && typeof err === 'object') {
        const errorObj = err as any;
        statusCode = errorObj.status || errorObj.statusCode;
      }

      console.error('Sign in error:', {
        message: appError.message,
        code: appError.code,
        statusCode: statusCode,
        context: appError.context,
        originalError: appError.originalError,
      });

      // Convert AppError to AuthError format for compatibility
      const authError: AuthError = {
        message: appError.message,
        status: statusCode || 0,
        name: appError.code,
      } as AuthError;

      return { error: authError };
    } finally {
      setLoading(false);
    }
  }, [updateSession]);

  /**
   * Sign up with email and password
   * Includes retry logic for transient errors
   */
  const signUp = useCallback(async (email: string, password: string) => {
    setLoading(true);
    try {
      // Use retryable operation wrapper for better error handling
      const result = await createRetryableSupabaseOperation(
        async () => {
          const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
              // Email confirmation is handled by Supabase
              emailRedirectTo: `${window.location.origin}/auth/callback`,
            },
          });

          if (error) {
            // Convert Supabase error to AppError for better handling
            throw handleSupabaseError(error, 'signUp');
          }

          return data;
        },
        { operation: 'signUp', component: 'AuthContext' }
      );

      // Note: User might need to confirm email before session is available
      updateSession(result.session);
      return { error: null };
    } catch (err) {
      // Handle errors with proper classification
      const appError = err instanceof AppError 
        ? err 
        : handleSupabaseError(err, 'signUp');

      // Extract status code from original error if available (for Supabase AuthApiError)
      let statusCode = appError.statusCode;
      if (!statusCode && err && typeof err === 'object') {
        const errorObj = err as any;
        statusCode = errorObj.status || errorObj.statusCode;
      }

      console.error('Sign up error:', {
        message: appError.message,
        code: appError.code,
        statusCode: statusCode,
        context: appError.context,
        originalError: appError.originalError,
      });

      // Convert AppError to AuthError format for compatibility
      const authError: AuthError = {
        message: appError.message,
        status: statusCode || 0,
        name: appError.code,
      } as AuthError;

      return { error: authError };
    } finally {
      setLoading(false);
    }
  }, [updateSession]);

  /**
   * Sign out
   */
  const signOut = useCallback(async () => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signOut();
      
      if (error) {
        return { error };
      }

      updateSession(null);
      clearAuthCache();
      return { error: null };
    } catch (err) {
      return { error: err as AuthError };
    } finally {
      setLoading(false);
    }
  }, [updateSession]);

  /**
   * Reset password (send reset email)
   * Includes retry logic for transient errors
   */
  const resetPassword = useCallback(async (email: string) => {
    try {
      // Use retryable operation wrapper for better error handling
      await createRetryableSupabaseOperation(
        async () => {
          const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/auth/reset-password`,
          });

          if (error) {
            throw handleSupabaseError(error, 'resetPassword');
          }
        },
        { operation: 'resetPassword', component: 'AuthContext' }
      );

      return { error: null };
    } catch (err) {
      // Handle errors with proper classification
      const appError = err instanceof AppError 
        ? err 
        : handleSupabaseError(err, 'resetPassword');

      console.error('Reset password error:', {
        message: appError.message,
        code: appError.code,
        statusCode: appError.statusCode,
        context: appError.context,
      });

      // Convert AppError to AuthError format for compatibility
      const authError: AuthError = {
        message: appError.message,
        status: appError.statusCode || 0,
        name: appError.code,
      } as AuthError;

      return { error: authError };
    }
  }, []);

  /**
   * Update password (after password reset)
   * Includes retry logic and better error handling
   */
  const updatePassword = useCallback(async (newPassword: string) => {
    setLoading(true);
    try {
      // Use retryable operation wrapper for better error handling
      await createRetryableSupabaseOperation(
        async () => {
          const { error } = await supabase.auth.updateUser({
            password: newPassword,
          });

          if (error) {
            throw handleSupabaseError(error, 'updatePassword');
          }
        },
        { operation: 'updatePassword', component: 'AuthContext' }
      );

      return { error: null };
    } catch (err) {
      // Handle errors with proper classification
      const appError = err instanceof AppError 
        ? err 
        : handleSupabaseError(err, 'updatePassword');

      console.error('Update password error:', {
        message: appError.message,
        code: appError.code,
        statusCode: appError.statusCode,
        context: appError.context,
      });

      // Convert AppError to AuthError format for compatibility
      const authError: AuthError = {
        message: appError.message,
        status: appError.statusCode || 0,
        name: appError.code,
      } as AuthError;

      return { error: authError };
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Resend email confirmation
   * Sends a new confirmation email to the user
   */
  const resendConfirmationEmail = useCallback(async (email: string) => {
    try {
      // Use retryable operation wrapper for better error handling
      await createRetryableSupabaseOperation(
        async () => {
          const { error } = await supabase.auth.resend({
            type: 'signup',
            email: email,
            options: {
              emailRedirectTo: `${window.location.origin}/auth/callback`,
            },
          });

          if (error) {
            throw handleSupabaseError(error, 'resendConfirmationEmail');
          }
        },
        { operation: 'resendConfirmationEmail', component: 'AuthContext' }
      );

      return { error: null };
    } catch (err) {
      // Handle errors with proper classification
      const appError = err instanceof AppError 
        ? err 
        : handleSupabaseError(err, 'resendConfirmationEmail');

      console.error('Resend confirmation email error:', {
        message: appError.message,
        code: appError.code,
        statusCode: appError.statusCode,
        context: appError.context,
      });

      // Convert AppError to AuthError format for compatibility
      const authError: AuthError = {
        message: appError.message,
        status: appError.statusCode || 0,
        name: appError.code,
      } as AuthError;

      return { error: authError };
    }
  }, []);

  /**
   * Sign in with GitHub OAuth
   * Redirects to GitHub for authentication
   */
  const signInWithGitHub = useCallback(async () => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'github',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) {
        setLoading(false);
        const appError = handleSupabaseError(error, 'signInWithGitHub');
        console.error('GitHub OAuth error:', {
          message: appError.message,
          code: appError.code,
          statusCode: appError.statusCode,
        });

        const authError: AuthError = {
          message: appError.message,
          status: appError.statusCode || 0,
          name: appError.code,
        } as AuthError;

        return { error: authError };
      }

      // OAuth redirect will happen, so we don't set loading to false here
      // The onAuthStateChange listener will handle the session update
      return { error: null };
    } catch (err) {
      setLoading(false);
      const appError = err instanceof AppError 
        ? err 
        : handleSupabaseError(err, 'signInWithGitHub');

      const authError: AuthError = {
        message: appError.message,
        status: appError.statusCode || 0,
        name: appError.code,
      } as AuthError;

      return { error: authError };
    }
  }, []);

  /**
   * Sign in with Google OAuth
   * Redirects to Google for authentication
   */
  const signInWithGoogle = useCallback(async () => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) {
        setLoading(false);
        const appError = handleSupabaseError(error, 'signInWithGoogle');
        console.error('Google OAuth error:', {
          message: appError.message,
          code: appError.code,
          statusCode: appError.statusCode,
        });

        const authError: AuthError = {
          message: appError.message,
          status: appError.statusCode || 0,
          name: appError.code,
        } as AuthError;

        return { error: authError };
      }

      // OAuth redirect will happen, so we don't set loading to false here
      // The onAuthStateChange listener will handle the session update
      return { error: null };
    } catch (err) {
      setLoading(false);
      const appError = err instanceof AppError 
        ? err 
        : handleSupabaseError(err, 'signInWithGoogle');

      const authError: AuthError = {
        message: appError.message,
        status: appError.statusCode || 0,
        name: appError.code,
      } as AuthError;

      return { error: authError };
    }
  }, []);

  /**
   * Refresh session manually
   * Follows Supabase best practices:
   * - Single attempt (no manual retries)
   * - Relies on Supabase's built-in autoRefreshToken mechanism
   * - Errors are logged but don't trigger infinite retries
   * - Handles invalid refresh tokens gracefully
   */
  const refreshSession = useCallback(async () => {
    try {
      const { data: { session }, error } = await supabase.auth.refreshSession();
      
      if (error) {
        // Check for refresh token errors
        const isRefreshTokenError = 
          error.message?.includes('Invalid Refresh Token') ||
          error.message?.includes('Refresh Token Not Found') ||
          error.message?.includes('refresh_token_not_found') ||
          error.status === 401;

        if (isRefreshTokenError) {
          // Invalid refresh token - clear session and sign out locally
          console.warn('Refresh token invalid or expired, clearing session:', error.message);
          try {
            // Sign out locally to clear invalid session
            await supabase.auth.signOut({ scope: 'local' });
          } catch (signOutError) {
            // Ignore signOut errors
            console.warn('Error during signOut:', signOutError);
          }
          updateSession(null);
          clearAuthCache();
          return;
        }

        // Other errors - log but don't clear session
        console.error('Error refreshing session:', error);
        return;
      }

      updateSession(session);
    } catch (err: any) {
      // Handle unexpected errors
      const errorMessage = err?.message || 'Unknown error';
      const isRefreshTokenError = 
        errorMessage.includes('Invalid Refresh Token') ||
        errorMessage.includes('Refresh Token Not Found') ||
        errorMessage.includes('refresh_token_not_found');

      if (isRefreshTokenError) {
        // Try to clear invalid session
        try {
          await supabase.auth.signOut({ scope: 'local' });
        } catch {
          // Ignore errors
        }
        updateSession(null);
        clearAuthCache();
        return;
      }

      console.error('Error refreshing session:', err);
      // Don't clear session on other errors - let it expire naturally
      // Supabase's autoRefreshToken will handle retries automatically
    }
  }, [updateSession]);

  const value: AuthContextType = {
    user,
    session,
    loading,
    initialized,
    isOnline,
    signIn,
    signUp,
    signInWithGitHub,
    signInWithGoogle,
    signOut,
    resetPassword,
    updatePassword,
    resendConfirmationEmail,
    refreshSession,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * Hook to use auth context
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

