/**
 * Supabase Client Configuration
 * 
 * Industry-standard Supabase client setup with:
 * - Automatic session refresh
 * - Persistent session storage
 * - Error handling
 * - Type safety
 */

import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Get Supabase credentials from environment variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Validate and log configuration (helpful for debugging)
if (!supabaseUrl || !supabaseAnonKey) {
  const errorMsg = `Missing Supabase environment variables:
    - VITE_SUPABASE_URL: ${supabaseUrl ? '✅ Set' : '❌ Missing'}
    - VITE_SUPABASE_ANON_KEY: ${supabaseAnonKey ? '✅ Set' : '❌ Missing'}
    
    Please ensure these are set in your environment or .env.local file.
    For production builds, ensure they are passed as build arguments.`;
  
  console.error('Supabase Configuration Error:', errorMsg);
  throw new Error(errorMsg);
}

// Validate URL format
if (!supabaseUrl.startsWith('http://') && !supabaseUrl.startsWith('https://')) {
  const errorMsg = `Invalid Supabase URL format: "${supabaseUrl}". URL must start with http:// or https://`;
  console.error('Supabase Configuration Error:', errorMsg);
  throw new Error(errorMsg);
}

// Log configuration in development (not in production for security)
if (import.meta.env.DEV) {
  console.log('Supabase Client Initialized:', {
    url: supabaseUrl,
    keyPrefix: supabaseAnonKey.substring(0, 20) + '...',
  });
}

/**
 * Create and configure Supabase client with best practices
 * Includes custom fetch handler for better error reporting
 */
export const supabase: SupabaseClient = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    // Automatically refresh tokens before they expire
    autoRefreshToken: true,
    // Persist session in localStorage
    persistSession: true,
    // Detect session from URL (for OAuth redirects)
    detectSessionInUrl: true,
    // Storage key for session persistence
    storageKey: 'supabase.auth.token',
    // Storage implementation (defaults to localStorage)
    storage: typeof window !== 'undefined' ? window.localStorage : undefined,
    // Flow type for authentication
    flowType: 'pkce', // Recommended for security (Proof Key for Code Exchange)
  },
  global: {
    headers: {
      'x-client-info': 'kawaii-meme-maker-2000',
    },
    // Custom fetch handler for better error reporting
    fetch: (url, options = {}) => {
      // Log fetch errors in development
      if (import.meta.env.DEV) {
        console.debug('Supabase Request:', {
          url: typeof url === 'string' ? url : url.toString(),
          method: options.method || 'GET',
        });
      }
      
      return fetch(url, options).catch((error) => {
        // Enhanced error logging for "Failed to fetch" errors
        console.error('Supabase Fetch Error:', {
          message: error.message,
          url: typeof url === 'string' ? url : url.toString(),
          supabaseUrl,
          errorType: error.name,
          // Check if it's a network error
          isNetworkError: error.message.includes('Failed to fetch') || 
                         error.message.includes('NetworkError') ||
                         error.message.includes('Network request failed'),
        });
        
        // Provide more helpful error message
        if (error.message.includes('Failed to fetch')) {
          const helpfulError = new Error(
            `Unable to connect to Supabase. Please check:\n` +
            `1. Supabase URL is correct: ${supabaseUrl}\n` +
            `2. Your internet connection is working\n` +
            `3. CORS is properly configured in Supabase dashboard\n` +
            `4. The Supabase project is active and accessible`
          );
          helpfulError.name = 'SupabaseConnectionError';
          throw helpfulError;
        }
        
        throw error;
      });
    },
  },
  db: {
    schema: 'public',
  },
  realtime: {
    // Configure realtime if needed
    params: {
      eventsPerSecond: 10,
    },
  },
});

/**
 * Helper function to get the current session
 */
export async function getSession() {
  const { data: { session }, error } = await supabase.auth.getSession();
  if (error) {
    console.error('Error getting session:', error);
    return null;
  }
  return session;
}

/**
 * Helper function to get the current user
 */
export async function getCurrentUser() {
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error) {
    console.error('Error getting user:', error);
    return null;
  }
  return user;
}

/**
 * Helper function to sign out
 */
export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) {
    console.error('Error signing out:', error);
    throw error;
  }
}

