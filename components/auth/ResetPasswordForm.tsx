/**
 * Reset Password Form Component
 * 
 * Industry-standard password reset form with:
 * - Email validation
 * - Success/error states
 * - Loading states
 * - Accessibility
 */

import React, { useState, FormEvent } from 'react';
import { useAuth } from '../../contexts/AuthContext';

interface ResetPasswordFormProps {
  onSuccess?: () => void;
  onSwitchToLogin?: () => void;
}

export function ResetPasswordForm({ onSuccess, onSwitchToLogin }: ResetPasswordFormProps) {
  const { resetPassword, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const validateEmail = (email: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    // Validation
    if (!email.trim()) {
      setError('Email is required');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    // Send reset email
    const { error: resetError } = await resetPassword(email.trim());

    if (resetError) {
      setError(resetError.message || 'An error occurred. Please try again.');
      return;
    }

    // Success
    setSuccess(true);
    if (onSuccess) {
      onSuccess();
    }
  };

  if (success) {
    return (
      <div className="space-y-5 font-gal animate-fade-in">
        <div className="bg-green-200 border-2 border-green-600 shadow-out px-5 py-4 text-green-900 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-50 animate-shine" style={{ backgroundSize: '200% 200%' }}></div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl animate-bounce">📧</span>
              <p className="font-black text-base">Password reset email sent!</p>
            </div>
            <p className="text-sm mt-2 leading-relaxed">
            Check your email for a link to reset your password. If it doesn't appear within a few minutes, check your spam folder.
          </p>
          </div>
        </div>
        {onSwitchToLogin && (
          <button
            onClick={onSwitchToLogin}
            className="w-full font-pixel text-base px-6 py-3 bg-win-gray shadow-out active:shadow-in active:translate-y-[1px] text-black hover:brightness-110 transition-all relative overflow-hidden group"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <span>🔑</span>
              <span>Back to Sign In</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 font-gal">
      <div>
        <p className="text-sm text-gray-700 mb-5 font-gal leading-relaxed">
          Enter your email address and we'll send you a link to reset your password.
        </p>
        <div className="space-y-1">
          <label htmlFor="reset-email" className="block text-sm font-black mb-1.5 text-black">
            📧 Email
        </label>
        <input
          id="reset-email"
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
      </div>

      {error && (
        <div className="bg-red-200 border-2 border-red-600 shadow-out px-4 py-3 text-sm font-gal text-red-900 animate-fade-in">
          <div className="flex items-center gap-2">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full font-pixel text-base px-6 py-3 bg-win-gray shadow-out active:shadow-in active:translate-y-[1px] text-black disabled:bg-gray-400 disabled:cursor-not-allowed disabled:opacity-50 hover:brightness-110 transition-all relative overflow-hidden group"
      >
        <span className="relative z-10 flex items-center justify-center gap-2">
          {loading ? (
            <>
              <span className="animate-spin">⚙️</span>
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>📧</span>
              <span>Send Reset Link</span>
            </>
          )}
        </span>
        {!loading && (
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        )}
      </button>

      {onSwitchToLogin && (
        <div className="text-center text-sm font-gal pt-2">
          <button
            type="button"
            onClick={onSwitchToLogin}
            className="text-blue-800 hover:text-gal-pink underline font-bold transition-colors"
            disabled={loading}
          >
            Back to Sign In
          </button>
        </div>
      )}
    </form>
  );
}

