/**
 * Signup Form Component
 * 
 * Industry-standard signup form with:
 * - Email and password validation
 * - Password strength requirements
 * - Error handling
 * - Loading states
 * - Accessibility
 */

import React, { useState, FormEvent } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { classifyError } from '../../utils/errorHandler';

interface SignupFormProps {
  onSuccess?: () => void;
  onSwitchToLogin?: () => void;
}

export function SignupForm({ onSuccess, onSwitchToLogin }: SignupFormProps) {
  const { signUp, signInWithGitHub, signInWithGoogle, loading } = useAuth();
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<'github' | 'google' | null>(null);

  const validateEmail = (email: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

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
    setSuccess(false);

    // Validation
    if (!email.trim()) {
      setError(t.emailRequired);
      return;
    }

    if (!validateEmail(email)) {
      setError(t.invalidEmail);
      return;
    }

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

    // Sign up with enhanced error handling
    const { error: signUpError } = await signUp(email.trim(), password);

    if (signUpError) {
      // Classify error for better user messaging
      const errorClassification = classifyError(signUpError);
      
      // User-friendly error messages based on error type
      if (signUpError.message.includes('User already registered') || 
          signUpError.message.includes('already registered')) {
        setError(t.userAlreadyExists);
      } else if (signUpError.message.includes('Password') || 
                 signUpError.message.includes('password')) {
        setError(t.passwordTooWeak);
      } else if (errorClassification.type === 'network') {
        // Network errors - provide helpful guidance
        setError(
          'Unable to connect to authentication service. ' +
          'Please check your internet connection and try again. ' +
          'If the problem persists, the service may be temporarily unavailable.'
        );
      } else if (errorClassification.type === 'server') {
        // Server errors - suggest retry
        setError(
          'The server encountered an error. This is usually temporary. ' +
          'Please try again in a moment. If the problem continues, please contact support.'
        );
      } else if (errorClassification.type === 'auth') {
        // Auth-specific errors
        setError(errorClassification.userMessage || t.genericError);
      } else {
        // Generic errors
        setError(errorClassification.userMessage || signUpError.message || t.genericError);
      }
      return;
    }

    // Success - user may need to confirm email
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
              <span className="text-2xl animate-bounce">✨</span>
              <p className="font-black text-base">{t.accountCreated}</p>
            </div>
            <p className="text-sm mt-2 leading-relaxed">
              {t.accountCreatedDesc}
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
              <span>{t.goToSignIn}</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 font-gal">
      <div className="space-y-1">
        <label htmlFor="signup-email" className="block text-sm font-black mb-1.5 text-black">
          📧 {t.email}
        </label>
        <input
          id="signup-email"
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
        <label htmlFor="signup-password" className="block text-sm font-black mb-1.5 text-black">
          🔒 {t.password}
        </label>
        <div className="relative">
          <input
            id="signup-password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            required
            autoComplete="new-password"
            className="w-full px-3 py-2.5 bg-win-light border-2 border-win-shadow shadow-in focus:outline-dotted focus:outline-2 focus:outline-black focus:border-gal-pink/50 disabled:bg-gray-300 font-gal text-black text-sm pr-10 transition-all hover:shadow-[inset_0_0_5px_rgba(255,105,180,0.1)]"
            placeholder="At least 6 characters"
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
        <label htmlFor="signup-confirm-password" className="block text-sm font-black mb-1.5 text-black">
          🔒 {t.confirmPassword}
        </label>
        <input
          id="signup-confirm-password"
          type={showPassword ? 'text' : 'password'}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          disabled={loading}
          required
          autoComplete="new-password"
          className="w-full px-3 py-2.5 bg-win-light border-2 border-win-shadow shadow-in focus:outline-dotted focus:outline-2 focus:outline-black focus:border-gal-pink/50 disabled:bg-gray-300 font-gal text-black text-sm transition-all hover:shadow-[inset_0_0_5px_rgba(255,105,180,0.1)]"
          placeholder="Confirm your password"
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

      {/* OAuth Buttons */}
      <div className="space-y-3">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t-2 border-win-shadow"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-win-gray text-gray-600 font-gal">or sign up with</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={async () => {
              setOauthLoading('github');
              setError(null);
              const { error: oauthError } = await signInWithGitHub();
              if (oauthError) {
                setError(oauthError.message || 'Failed to sign up with GitHub');
                setOauthLoading(null);
              }
            }}
            disabled={loading || oauthLoading !== null}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-win-light border-2 border-win-shadow shadow-in active:shadow-out active:translate-y-[1px] text-black disabled:bg-gray-300 disabled:cursor-not-allowed hover:brightness-110 transition-all font-gal text-sm"
          >
            {oauthLoading === 'github' ? (
              <span className="animate-spin">⚙️</span>
            ) : (
              <>
                <span>🐙</span>
                <span>GitHub</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={async () => {
              setOauthLoading('google');
              setError(null);
              const { error: oauthError } = await signInWithGoogle();
              if (oauthError) {
                setError(oauthError.message || 'Failed to sign up with Google');
                setOauthLoading(null);
              }
            }}
            disabled={loading || oauthLoading !== null}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-win-light border-2 border-win-shadow shadow-in active:shadow-out active:translate-y-[1px] text-black disabled:bg-gray-300 disabled:cursor-not-allowed hover:brightness-110 transition-all font-gal text-sm"
          >
            {oauthLoading === 'google' ? (
              <span className="animate-spin">⚙️</span>
            ) : (
              <>
                <span>🔍</span>
                <span>Google</span>
              </>
            )}
          </button>
        </div>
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
              <span>{t.creatingAccount}</span>
            </>
          ) : (
            <>
              <span>✨</span>
              <span>{t.signUp}</span>
            </>
          )}
        </span>
        {!loading && (
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        )}
      </button>

      {onSwitchToLogin && (
        <div className="text-center text-sm font-gal pt-2">
          <span className="text-gray-700">{t.alreadyHaveAccount} </span>
          <button
            type="button"
            onClick={onSwitchToLogin}
            className="text-blue-800 hover:text-gal-pink underline font-bold transition-colors"
            disabled={loading}
          >
            {t.signInLink}
          </button>
        </div>
      )}
    </form>
  );
}

