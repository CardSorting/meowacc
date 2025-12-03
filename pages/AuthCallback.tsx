/**
 * Auth Callback Handler
 * 
 * Handles OAuth redirects and email confirmation links from Supabase.
 * Industry-standard implementation for handling auth callbacks.
 * 
 * This should be called on app initialization to handle auth callbacks.
 */

import { supabase } from '../lib/supabase';

export async function handleAuthCallback(): Promise<{
  success: boolean;
  message: string;
  requiresPasswordUpdate?: boolean;
}> {
  try {
    // Check if we're in a callback (has hash params)
    if (!window.location.hash) {
      return { success: false, message: 'No callback data' };
    }

    // Get the hash from URL (contains tokens)
    const hashParams = new URLSearchParams(window.location.hash.substring(1));
    const accessToken = hashParams.get('access_token');
    const refreshToken = hashParams.get('refresh_token');
    const error = hashParams.get('error');
    const errorDescription = hashParams.get('error_description');
    const type = hashParams.get('type');

    // Check for errors
    if (error) {
      return {
        success: false,
        message: errorDescription || error || 'Authentication failed',
      };
    }

    // Handle password reset callback
    if (type === 'recovery') {
      if (accessToken && refreshToken) {
        // Set the session
        const { error: sessionError } = await supabase.auth.setSession({
          access_token: accessToken,
          refresh_token: refreshToken,
        });

        if (sessionError) {
          throw sessionError;
        }

        // Clear the hash from URL
        window.history.replaceState(null, '', window.location.pathname);

        return {
          success: true,
          message: 'Password reset link verified',
          requiresPasswordUpdate: true,
        };
      } else {
        return {
          success: false,
          message: 'Invalid or expired reset link',
        };
      }
    }

    // Handle email confirmation or OAuth
    if (accessToken && refreshToken) {
      // Set the session
      const { error: sessionError } = await supabase.auth.setSession({
        access_token: accessToken,
        refresh_token: refreshToken,
      });

      if (sessionError) {
        throw sessionError;
      }

      // Clear the hash from URL
      window.history.replaceState(null, '', window.location.pathname);

      return {
        success: true,
        message: 'Authentication successful',
      };
    }

    return {
      success: false,
      message: 'Invalid callback data',
    };
  } catch (err: any) {
    console.error('Auth callback error:', err);
    return {
      success: false,
      message: err.message || 'An error occurred during authentication',
    };
  }
}

