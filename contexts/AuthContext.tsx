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

interface AuthContextType {
  // State
  user: User | null;
  session: Session | null;
  loading: boolean;
  initialized: boolean;
  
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
   */
  useEffect(() => {
    if (!session || !session.expires_at) return;

    const expiresAt = session.expires_at * 1000;
    const refreshThreshold = 5 * 60 * 1000; // 5 minutes before expiry
    const timeUntilRefresh = expiresAt - Date.now() - refreshThreshold;

    if (timeUntilRefresh <= 0) {
      // Already past refresh threshold, refresh now
      supabase.auth.refreshSession().then(({ data: { session: newSession } }) => {
        if (newSession) {
          updateSession(newSession);
        }
      });
      return;
    }

    // Schedule refresh
    const timeoutId = setTimeout(() => {
      supabase.auth.refreshSession().then(({ data: { session: newSession } }) => {
        if (newSession) {
          updateSession(newSession);
        }
      });
    }, timeUntilRefresh);

    return () => clearTimeout(timeoutId);
  }, [session, updateSession]);

  /**
   * Initialize auth state on mount
   */
  useEffect(() => {
    let mounted = true;

    // Get initial session
    supabase.auth.getSession().then(({ data: { session }, error }) => {
      if (!mounted) return;
      
      if (error) {
        console.error('Error getting initial session:', error);
      }
      
      updateSession(session);
      setLoading(false);
      setInitialized(true);
    });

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
  }, [updateSession]);

  /**
   * Sign in with email and password
   */
  const signIn = useCallback(async (email: string, password: string) => {
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        return { error };
      }

      updateSession(data.session);
      return { error: null };
    } catch (err) {
      return { error: err as AuthError };
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Sign up with email and password
   */
  const signUp = useCallback(async (email: string, password: string) => {
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          // Email confirmation is handled by Supabase
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) {
        return { error };
      }

      // Note: User might need to confirm email before session is available
      updateSession(data.session);
      return { error: null };
    } catch (err) {
      return { error: err as AuthError };
    } finally {
      setLoading(false);
    }
  }, []);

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
   */
  const resetPassword = useCallback(async (email: string) => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/reset-password`,
      });

      return { error };
    } catch (err) {
      return { error: err as AuthError };
    }
  }, []);

  /**
   * Update password (after password reset)
   */
  const updatePassword = useCallback(async (newPassword: string) => {
    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      return { error };
    } catch (err) {
      return { error: err as AuthError };
    }
  }, []);

  /**
   * Refresh session manually
   */
  const refreshSession = useCallback(async () => {
    try {
      const { data: { session }, error } = await supabase.auth.refreshSession();
      
      if (error) {
        console.error('Error refreshing session:', error);
        return;
      }

      updateSession(session);
    } catch (err) {
      console.error('Error refreshing session:', err);
    }
  }, [updateSession]);

  const value: AuthContextType = {
    user,
    session,
    loading,
    initialized,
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

