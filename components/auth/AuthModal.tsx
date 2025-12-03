/**
 * Authentication Modal Component
 * 
 * Unified modal for all authentication flows:
 * - Login
 * - Signup
 * - Password Reset
 * - Update Password
 * 
 * Industry-standard implementation with smooth transitions and UX.
 */

import React, { useState } from 'react';
import { LoginForm } from './LoginForm';
import { SignupForm } from './SignupForm';
import { ResetPasswordForm } from './ResetPasswordForm';
import { UpdatePasswordForm } from './UpdatePasswordForm';

type AuthMode = 'login' | 'signup' | 'reset' | 'update-password';

interface AuthModalProps {
  initialMode?: AuthMode;
  onClose: () => void;
  onSuccess?: () => void;
}

export function AuthModal({ initialMode = 'login', onClose, onSuccess }: AuthModalProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode);

  const handleSuccess = () => {
    if (onSuccess) {
      onSuccess();
    } else {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 relative max-h-[90vh] overflow-y-auto">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl leading-none"
          aria-label="Close"
        >
          ×
        </button>

        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            {mode === 'login' && 'Sign In'}
            {mode === 'signup' && 'Create Account'}
            {mode === 'reset' && 'Reset Password'}
            {mode === 'update-password' && 'Update Password'}
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            {mode === 'login' && 'Welcome back! Please sign in to your account.'}
            {mode === 'signup' && 'Create a new account to get started.'}
            {mode === 'reset' && 'Enter your email to receive a password reset link.'}
            {mode === 'update-password' && 'Enter your new password below.'}
          </p>
        </div>

        {/* Forms */}
        <div>
          {mode === 'login' && (
            <LoginForm
              onSuccess={handleSuccess}
              onSwitchToSignup={() => setMode('signup')}
              onSwitchToReset={() => setMode('reset')}
            />
          )}

          {mode === 'signup' && (
            <SignupForm
              onSuccess={handleSuccess}
              onSwitchToLogin={() => setMode('login')}
            />
          )}

          {mode === 'reset' && (
            <ResetPasswordForm
              onSuccess={handleSuccess}
              onSwitchToLogin={() => setMode('login')}
            />
          )}

          {mode === 'update-password' && (
            <UpdatePasswordForm onSuccess={handleSuccess} />
          )}
        </div>
      </div>
    </div>
  );
}

