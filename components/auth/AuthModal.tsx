/**
 * Authentication Modal Component
 * 
 * Unified modal for all authentication flows:
 * - Login
 * - Signup
 * - Password Reset
 * - Update Password
 * 
 * Windows 95/98 styled implementation matching MemeStudio aesthetic.
 */

import React, { useState } from 'react';
import { Window } from '../Window';
import { LoginForm } from './LoginForm';
import { SignupForm } from './SignupForm';
import { ResetPasswordForm } from './ResetPasswordForm';
import { UpdatePasswordForm } from './UpdatePasswordForm';
import { useLanguage } from '../../contexts/LanguageContext';

type AuthMode = 'login' | 'signup' | 'reset' | 'update-password';

interface AuthModalProps {
  initialMode?: AuthMode;
  onClose: () => void;
  onSuccess?: () => void;
}

export function AuthModal({ initialMode = 'login', onClose, onSuccess }: AuthModalProps) {
  const { t } = useLanguage();
  const [mode, setMode] = useState<AuthMode>(initialMode);

  const handleSuccess = () => {
    if (onSuccess) {
      onSuccess();
    } else {
      onClose();
    }
  };

  const getTitle = () => {
    switch (mode) {
      case 'login': return t.signInTitle;
      case 'signup': return t.signUpTitle;
      case 'reset': return t.resetPasswordTitle;
      case 'update-password': return t.updatePasswordTitle;
      default: return 'Authentication';
    }
  };

  const getIcon = () => {
    switch (mode) {
      case 'login': return '🔑';
      case 'signup': return '✨';
      case 'reset': return '📧';
      case 'update-password': return '🔒';
      default: return '🔐';
    }
  };

  const getSubtitle = () => {
    switch (mode) {
      case 'login': return t.signInSubtitle;
      case 'signup': return t.signUpSubtitle;
      case 'reset': return t.resetPasswordSubtitle;
      case 'update-password': return t.updatePasswordSubtitle;
      default: return '';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 p-4 backdrop-blur-sm">
      <div className="max-w-md w-full relative animate-fade-in">
        <Window title={getTitle()} icon={getIcon()} className="shadow-2xl relative">
          {/* Subtle glow effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-gal-pink/20 via-purple-500/20 to-blue-400/20 rounded-sm blur-sm opacity-50"></div>
          
          {/* Holographic Sheen Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-30 pointer-events-none animate-shine" style={{ backgroundSize: '200% 200%' }}></div>
          
          <div className="p-6 md:p-8 bg-win-gray max-h-[80vh] overflow-y-auto relative z-10">
            {/* Header */}
            <div className="mb-6 text-center">
              <div className="inline-block mb-2">
                <span className="text-3xl animate-pulse">{getIcon()}</span>
              </div>
              <p className="text-sm font-gal text-gray-700 leading-relaxed">
                {getSubtitle()}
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

            {/* Close button */}
            <div className="mt-6 flex justify-center">
              <button
                onClick={onClose}
                className="font-pixel text-sm px-6 py-2 bg-win-gray shadow-out active:shadow-in active:translate-y-[1px] text-black hover:brightness-110 transition-all"
                aria-label={t.close}
              >
                {t.close}
              </button>
            </div>
          </div>
        </Window>
      </div>
    </div>
  );
}

