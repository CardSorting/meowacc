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
  signOut: () => Promise<{ error: AuthError | null }>;
  resetPassword: (email: string) => Promise<{ error: AuthError | null }>;
  updatePassword: (newPassword: string) => Promise<{ error: AuthError | null }>;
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
          // Log but don't retry - Supabase's autoRefreshToken will handle it
          console.warn('Session refresh failed (will retry automatically):', error.message);
          return;
        }
        if (newSession) {
          updateSession(newSession);
        }
      }).catch((err) => {
        // Log error but don't retry - Supabase handles retries internally
        console.error('Error refreshing session:', err);
      });
      return;
    }

    // Schedule single refresh attempt before expiration
    const timeoutId = setTimeout(() => {
      supabase.auth.refreshSession().then(({ data: { session: newSession }, error }) => {
        if (error) {
          // Log but don't retry - Supabase's autoRefreshToken will handle it
          console.warn('Session refresh failed (will retry automatically):', error.message);
          return;
        }
        if (newSession) {
          updateSession(newSession);
        }
      }).catch((err) => {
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

        // Single attempt - Supabase handles retries internally
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (!mounted) return;
        
        if (error) {
          // Log error but don't retry manually - Supabase handles it
          console.error('Error getting initial session:', error);
        }
        
        updateSession(session);
        setLoading(false);
        setInitialized(true);
      } catch (err) {
        if (!mounted) return;
        console.error('Error initializing auth:', err);
        setLoading(false);
        setInitialized(true);
      }
    };

    initializeAuth();

    // Listen for auth state changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      
      updateSession(session);
      setLoading(false);
    });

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

      updateSession(result.session);
      return { error: null };
    } catch (err) {
      // Handle errors with proper classification
      const appError = err instanceof AppError 
        ? err 
        : handleSupabaseError(err, 'signIn');

      console.error('Sign in error:', {
        message: appError.message,
        code: appError.code,
        statusCode: appError.statusCode,
        context: appError.context,
        originalError: appError.originalError,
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

      console.error('Sign up error:', {
        message: appError.message,
        code: appError.code,
        statusCode: appError.statusCode,
        context: appError.context,
        originalError: appError.originalError,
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
   * Refresh session manually
   * Follows Supabase best practices:
   * - Single attempt (no manual retries)
   * - Relies on Supabase's built-in autoRefreshToken mechanism
   * - Errors are logged but don't trigger infinite retries
   */
  const refreshSession = useCallback(async () => {
    try {
      const { data: { session }, error } = await supabase.auth.refreshSession();
      
      if (error) {
        // Log error but don't retry - Supabase's autoRefreshToken handles retries
        console.error('Error refreshing session:', error);
        return;
      }

      updateSession(session);
    } catch (err) {
      console.error('Error refreshing session:', err);
      // Don't clear session on error - let it expire naturally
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
    signOut,
    resetPassword,
    updatePassword,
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

