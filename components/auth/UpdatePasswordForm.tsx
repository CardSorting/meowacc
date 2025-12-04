/**
 * Update Password Form Component
 * 
 * Used after clicking the password reset link from email.
 * Industry-standard implementation with validation and security.
 */

import React, { useState, FormEvent, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { supabase } from '../../lib/supabase';
import { classifyError } from '../../utils/errorHandler';

interface UpdatePasswordFormProps {
  onSuccess?: () => void;
}

export function UpdatePasswordForm({ onSuccess }: UpdatePasswordFormProps) {
  const { updatePassword, loading } = useAuth();
  const { t } = useLanguage();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isValidSession, setIsValidSession] = useState(false);

  // Check if we have a valid session for password reset
  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setIsValidSession(!!session);
    };
    checkSession();
  }, []);

  const validatePassword = (password: string): { valid: boolean; message?: string } => {
    if (password.length < 6) {
      return { valid: false, message: 'Password must be at least 6 characters' };
    }
    if (password.length > 72) {
      return { valid: false, message: 'Password must be less than 72 characters' };
    }
    return { valid: true };
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!password) {
      setError(t.passwordRequired);
      return;
    }

    const passwordValidation = validatePassword(password);
    if (!passwordValidation.valid) {
      setError(passwordValidation.message || t.passwordTooShort);
      return;
    }

    if (password !== confirmPassword) {
      setError(t.passwordsDoNotMatch);
      return;
    }

    // Update password with enhanced error handling
    const { error: updateError } = await updatePassword(password);

    if (updateError) {
      // Classify error for better user messaging
      const errorClassification = classifyError(updateError);
      
      // User-friendly error messages based on error type
      if (updateError.message.includes('Password') || 
          updateError.message.includes('password') ||
          updateError.message.includes('weak')) {
        setError(t.passwordTooWeak || updateError.message);
      } else if (errorClassification.type === 'network') {
        // Network errors - provide helpful guidance
        setError(
          'Unable to connect to authentication service. ' +
          'Please check your internet connection and try again.'
        );
      } else if (errorClassification.type === 'server') {
        // Server errors - suggest retry
        setError(
          'The server encountered an error. This is usually temporary. ' +
          'Please try again in a moment.'
        );
      } else if (errorClassification.type === 'auth') {
        // Auth-specific errors (e.g., session expired)
        setError(
          'Your session may have expired. Please request a new password reset link.'
        );
      } else {
        // Generic errors
        setError(errorClassification.userMessage || updateError.message || t.genericError);
      }
      return;
    }

    // Success
    if (onSuccess) {
      onSuccess();
    }
  };

  if (!isValidSession) {
    return (
      <div className="space-y-4 font-gal animate-fade-in">
        <div className="bg-yellow-200 border-2 border-yellow-600 shadow-out px-5 py-4 text-yellow-900 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-50 animate-shine" style={{ backgroundSize: '200% 200%' }}></div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">⚠️</span>
              <p className="font-black text-base">{t.invalidResetLink}</p>
            </div>
            <p className="text-sm mt-2 leading-relaxed">
              {t.invalidResetLinkDesc}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 font-gal">
      <div className="space-y-1">
        <label htmlFor="update-password" className="block text-sm font-black mb-1.5 text-black">
          🔒 {t.newPassword}
        </label>
        <div className="relative">
          <input
            id="update-password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            required
            autoComplete="new-password"
            className="w-full px-3 py-2.5 bg-win-light border-2 border-win-shadow shadow-in focus:outline-dotted focus:outline-2 focus:outline-black focus:border-gal-pink/50 disabled:bg-gray-300 font-gal text-black text-sm pr-10 transition-all hover:shadow-[inset_0_0_5px_rgba(255,105,180,0.1)]"
            placeholder="Enter new password"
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
        <p className="text-xs text-gray-600 mt-1.5 font-gal flex items-center gap-1">
          <span>💡</span>
          <span>{t.passwordRequirements}</span>
        </p>
      </div>

      <div className="space-y-1">
        <label htmlFor="update-confirm-password" className="block text-sm font-black mb-1.5 text-black">
          🔒 {t.confirmNewPassword}
        </label>
        <input
          id="update-confirm-password"
          type={showPassword ? 'text' : 'password'}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          disabled={loading}
          required
          autoComplete="new-password"
          className="w-full px-3 py-2.5 bg-win-light border-2 border-win-shadow shadow-in focus:outline-dotted focus:outline-2 focus:outline-black focus:border-gal-pink/50 disabled:bg-gray-300 font-gal text-black text-sm transition-all hover:shadow-[inset_0_0_5px_rgba(255,105,180,0.1)]"
          placeholder="Confirm new password"
        />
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
              <span>{t.updating}</span>
            </>
          ) : (
            <>
              <span>🔒</span>
              <span>{t.updatePassword}</span>
            </>
          )}
        </span>
        {!loading && (
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        )}
      </button>
    </form>
  );
}

