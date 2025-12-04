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
import { useLanguage } from '../../contexts/LanguageContext';
import { classifyError } from '../../utils/errorHandler';

interface LoginFormProps {
  onSuccess?: () => void;
  onSwitchToSignup?: () => void;
  onSwitchToReset?: () => void;
}

export function LoginForm({ onSuccess, onSwitchToSignup, onSwitchToReset }: LoginFormProps) {
  const { signIn, signInWithGitHub, signInWithGoogle, resendConfirmationEmail, loading } = useAuth();
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<'github' | 'google' | null>(null);
  const [isEmailNotConfirmed, setIsEmailNotConfirmed] = useState(false);
  const [resendingEmail, setResendingEmail] = useState(false);
  const [resendSuccess, setResendSuccess] = useState(false);

  const validateEmail = (email: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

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

    if (password.length < 6) {
      setError(t.passwordTooShort);
      return;
    }

    // Sign in with enhanced error handling
    const { error: signInError } = await signIn(email.trim(), password);

    if (signInError) {
      // Reset email confirmation state
      setIsEmailNotConfirmed(false);
      setResendSuccess(false);
      
      // Classify error for better user messaging
      const errorClassification = classifyError(signInError);
      const errorMessage = signInError.message.toLowerCase();
      
      // Check for email not confirmed error
      const isEmailConfirmError = 
        errorMessage.includes('email not confirmed') ||
        errorMessage.includes('email_not_confirmed') ||
        errorMessage.includes('email confirmation') ||
        signInError.name === 'AUTH_EMAIL_NOT_CONFIRMED' ||
        errorClassification.type === 'auth' && errorMessage.includes('confirm');
      
      if (isEmailConfirmError) {
        setIsEmailNotConfirmed(true);
        setError(t.emailNotConfirmed || 'Please confirm your email address before signing in. Check your inbox for a confirmation link.');
      } else if (errorMessage.includes('invalid login credentials') || 
                 errorMessage.includes('invalid credentials') ||
                 errorMessage.includes('invalid_credentials')) {
        setError(t.invalidCredentials);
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
        setError(errorClassification.userMessage || signInError.message || t.genericError);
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
          📧 {t.email}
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
          🔒 {t.password}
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
        <div className={`${isEmailNotConfirmed ? 'bg-yellow-100 border-yellow-600' : 'bg-red-200 border-red-600'} border-2 shadow-out px-4 py-3 text-sm font-gal ${isEmailNotConfirmed ? 'text-yellow-900' : 'text-red-900'} animate-fade-in`}>
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span>{isEmailNotConfirmed ? '📧' : '⚠️'}</span>
              <span>{error}</span>
            </div>
            {isEmailNotConfirmed && (
              <div className="space-y-2 pl-6">
                <p className="text-xs opacity-90">
                  Didn't receive the email? Check your spam folder or click below to resend.
                </p>
                {resendSuccess ? (
                  <div className="bg-green-200 border border-green-500 px-3 py-2 rounded text-xs">
                    <span className="flex items-center gap-2">
                      <span>✅</span>
                      <span>Confirmation email sent! Please check your inbox.</span>
                    </span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={async () => {
                      if (!email.trim()) {
                        setError('Please enter your email address first.');
                        return;
                      }
                      setResendingEmail(true);
                      setResendSuccess(false);
                      setError(null);
                      
                      const { error: resendError } = await resendConfirmationEmail(email.trim());
                      
                      if (resendError) {
                        setError(resendError.message || 'Failed to resend confirmation email. Please try again.');
                        setResendingEmail(false);
                      } else {
                        setResendSuccess(true);
                        setResendingEmail(false);
                        // Clear success message after 5 seconds
                        setTimeout(() => {
                          setResendSuccess(false);
                        }, 5000);
                      }
                    }}
                    disabled={resendingEmail || loading}
                    className="text-xs text-blue-800 hover:text-blue-900 underline font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {resendingEmail ? 'Sending...' : 'Resend confirmation email'}
                  </button>
                )}
              </div>
            )}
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
            <span className="px-2 bg-win-gray text-gray-600 font-gal">or continue with</span>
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
                setError(oauthError.message || 'Failed to sign in with GitHub');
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
                setError(oauthError.message || 'Failed to sign in with Google');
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

      <div className="flex items-center justify-between pt-1">
        <button
          type="button"
          onClick={onSwitchToReset}
          className="text-sm text-blue-800 hover:text-gal-pink underline font-gal transition-colors"
          disabled={loading}
        >
          {t.forgotPassword}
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
              <span>{t.signingIn}</span>
            </>
          ) : (
            <>
              <span>🔑</span>
              <span>{t.signIn}</span>
            </>
          )}
        </span>
        {!loading && (
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        )}
      </button>

      {onSwitchToSignup && (
        <div className="text-center text-sm font-gal pt-2">
          <span className="text-gray-700">{t.dontHaveAccount} </span>
          <button
            type="button"
            onClick={onSwitchToSignup}
            className="text-blue-800 hover:text-gal-pink underline font-bold transition-colors"
            disabled={loading}
          >
            {t.signUp}
          </button>
        </div>
      )}
    </form>
  );
}

