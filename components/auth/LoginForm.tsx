/**
 * Login Form Component
 * 
 * Industry-standard login form with:
 * - Email and password validation
 * - Error handling
 * - Loading states
 * - Accessibility
 * - Security best practices
 */

import React, { useState, FormEvent } from 'react';
import { useAuth } from '../../contexts/AuthContext';

interface LoginFormProps {
  onSuccess?: () => void;
  onSwitchToSignup?: () => void;
  onSwitchToReset?: () => void;
}

export function LoginForm({ onSuccess, onSwitchToSignup, onSwitchToReset }: LoginFormProps) {
  const { signIn, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const validateEmail = (email: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!email.trim()) {
      setError('Email is required');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    if (!password) {
      setError('Password is required');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    // Sign in
    const { error: signInError } = await signIn(email.trim(), password);

    if (signInError) {
      // User-friendly error messages
      if (signInError.message.includes('Invalid login credentials')) {
        setError('Invalid email or password. Please try again.');
      } else if (signInError.message.includes('Email not confirmed')) {
        setError('Please check your email and confirm your account before signing in.');
      } else {
        setError(signInError.message || 'An error occurred. Please try again.');
      }
      return;
    }

    // Success
    if (onSuccess) {
      onSuccess();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 font-gal">
      <div className="space-y-1">
        <label htmlFor="login-email" className="block text-sm font-black mb-1.5 text-black">
          📧 Email
        </label>
        <input
          id="login-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={loading}
          required
          autoComplete="email"
          className="w-full px-3 py-2.5 bg-win-light border-2 border-win-shadow shadow-in focus:outline-dotted focus:outline-2 focus:outline-black focus:border-gal-pink/50 disabled:bg-gray-300 font-gal text-black text-sm transition-all hover:shadow-[inset_0_0_5px_rgba(255,105,180,0.1)]"
          placeholder="you@example.com"
        />
      </div>

      <div className="space-y-1">
        <label htmlFor="login-password" className="block text-sm font-black mb-1.5 text-black">
          🔒 Password
        </label>
        <div className="relative">
          <input
            id="login-password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            required
            autoComplete="current-password"
            className="w-full px-3 py-2.5 bg-win-light border-2 border-win-shadow shadow-in focus:outline-dotted focus:outline-2 focus:outline-black focus:border-gal-pink/50 disabled:bg-gray-300 font-gal text-black text-sm pr-10 transition-all hover:shadow-[inset_0_0_5px_rgba(255,105,180,0.1)]"
            placeholder="Enter your password"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-black hover:text-gal-pink font-pixel text-lg transition-colors"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? '👁️' : '👁️‍🗨️'}
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-200 border-2 border-red-600 shadow-out px-4 py-3 text-sm font-gal text-red-900 animate-fade-in">
          <div className="flex items-center gap-2">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between pt-1">
        <button
          type="button"
          onClick={onSwitchToReset}
          className="text-sm text-blue-800 hover:text-gal-pink underline font-gal transition-colors"
          disabled={loading}
        >
          Forgot password?
        </button>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full font-pixel text-base px-6 py-3 bg-win-gray shadow-out active:shadow-in active:translate-y-[1px] text-black disabled:bg-gray-400 disabled:cursor-not-allowed disabled:opacity-50 hover:brightness-110 transition-all relative overflow-hidden group"
      >
        <span className="relative z-10 flex items-center justify-center gap-2">
          {loading ? (
            <>
              <span className="animate-spin">⚙️</span>
              <span>Signing in...</span>
            </>
          ) : (
            <>
              <span>🔑</span>
              <span>Sign In</span>
            </>
          )}
        </span>
        {!loading && (
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        )}
      </button>

      {onSwitchToSignup && (
        <div className="text-center text-sm font-gal pt-2">
          <span className="text-gray-700">Don't have an account? </span>
          <button
            type="button"
            onClick={onSwitchToSignup}
            className="text-blue-800 hover:text-gal-pink underline font-bold transition-colors"
            disabled={loading}
          >
            Sign up
          </button>
        </div>
      )}
    </form>
  );
}

