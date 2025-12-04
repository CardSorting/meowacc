import React, { useState, useEffect } from 'react';
import { Window } from './components/Window';
import { MemeStudio } from './components/MemeStudio';
import { LandingPage } from './components/LandingPage';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { UserMenu } from './components/auth/UserMenu';
import { UpdatePasswordForm } from './components/auth/UpdatePasswordForm';
import { handleAuthCallback } from './pages/AuthCallback';
import { ErrorBoundary } from './components/ErrorBoundary';

function AppContent() {
  const { user, initialized } = useAuth();
  const { t } = useLanguage();
  const [showPasswordUpdate, setShowPasswordUpdate] = useState(false);
  const [authCallbackProcessed, setAuthCallbackProcessed] = useState(false);

  // Handle auth callbacks on mount
  useEffect(() => {
    const processCallback = async () => {
      if (authCallbackProcessed) return;
      
      // Check if we're in a callback (has hash params)
      if (window.location.hash) {
        const result = await handleAuthCallback();
        
        if (result.success) {
          if (result.requiresPasswordUpdate) {
            setShowPasswordUpdate(true);
          }
        }
        
        setAuthCallbackProcessed(true);
      } else {
        setAuthCallbackProcessed(true);
      }
    };

    processCallback();
  }, [authCallbackProcessed]);

  const handleGetStarted = () => {
    // This will be called after successful authentication
    // The component will re-render with user state
  };

  // Show loading state
  if (!initialized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#008080] via-[#0080FF] to-[#8000FF]">
        <Window title={t.loading} icon="⏳">
          <div className="p-6 text-center">
            <p className="font-gal text-black">{t.loading} MEOWACC 2000...</p>
          </div>
        </Window>
      </div>
    );
  }

  // Show landing page if not authenticated
  if (!user) {
    return <LandingPage onGetStarted={handleGetStarted} />;
  }

  // Show password update if required
  if (showPasswordUpdate) {
    return (
      <div className="min-h-screen p-2 md:p-6 flex items-center justify-center relative overflow-hidden font-pixel bg-gradient-to-br from-[#008080] via-[#0080FF] to-[#8000FF]">
        <div className="max-w-2xl w-full z-10">
          <Window title="Update Password" icon="🔒">
            <div className="p-6 max-w-md mx-auto">
              <h2 className="text-2xl font-bold mb-4 font-gal text-black">Update Password</h2>
              <UpdatePasswordForm
                onSuccess={() => {
    setShowPasswordUpdate(false);
                }}
              />
            </div>
          </Window>
        </div>
      </div>
    );
  }

  // Show main app (MemeStudio) when authenticated
  return (
    <div className="min-h-screen p-2 md:p-6 flex items-center justify-center relative overflow-hidden font-pixel">
      
      {/* Desktop Icons - Hidden on mobile */}
      <div className="fixed top-6 left-6 flex flex-col gap-8 z-0 pointer-events-none hidden md:flex">
         <div className="flex flex-col items-center gap-1 w-20 group pointer-events-auto cursor-pointer">
            <div className="text-4xl filter drop-shadow-md mb-1 transition-transform group-active:translate-y-1">💻</div>
            <span className="text-white bg-[#008080] text-xs px-1 dotted-border shadow-sm">My Computer</span>
         </div>
         <div className="flex flex-col items-center gap-1 w-20 group pointer-events-auto cursor-pointer">
            <div className="text-4xl filter drop-shadow-md mb-1 transition-transform group-active:translate-y-1">🗑️</div>
            <span className="text-white bg-[#008080] text-xs px-1 dotted-border shadow-sm">Recycle Bin</span>
         </div>
         <div className="flex flex-col items-center gap-1 w-20 group pointer-events-auto cursor-pointer">
            <div className="text-4xl filter drop-shadow-md mb-1 transition-transform group-active:translate-y-1">🌐</div>
            <span className="text-white bg-[#008080] text-xs px-1 dotted-border shadow-sm">Internet</span>
         </div>
      </div>

      {/* Auth Button/User Menu - Top Right */}
      <div className="fixed top-4 right-4 z-50">
          <UserMenu />
      </div>

      <div className="max-w-5xl w-full z-10 h-[92vh] md:h-[85vh] flex flex-col">
        <Window title="MEOWACC 2000" icon="🎨" className="h-full">
            <MemeStudio />
        </Window>
      </div>

      {/* Taskbar */}
      <div className="fixed bottom-0 left-0 right-0 h-8 bg-win-gray shadow-out flex items-center px-1 gap-1 z-50">
          <button className="flex items-center gap-1 px-2 py-0.5 bg-win-gray shadow-out active:shadow-in font-bold text-sm hover:brightness-110 active:translate-y-[1px]">
              <span className="font-gal italic font-black">🪟 Start</span>
          </button>
          <div className="w-[2px] h-6 bg-gray-400 mx-1 shadow-in"></div>
          <div className="flex-1"></div>
          <div className="bg-win-gray shadow-in px-3 py-0.5 text-xs flex items-center gap-2">
            <span className="w-4 h-4">🔈</span>
            <span className="hidden sm:inline">11:59 PM</span>
          </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary
      onError={(error, errorInfo) => {
        // Log errors for monitoring
        console.error('App-level error:', error, errorInfo);
      }}
    >
      <LanguageProvider>
        <ErrorBoundary
          resetOnPropsChange={false}
          onError={(error, errorInfo) => {
            console.error('LanguageProvider error:', error, errorInfo);
          }}
        >
          <AuthProvider>
            <ErrorBoundary
              resetOnPropsChange={false}
              onError={(error, errorInfo) => {
                console.error('AuthProvider error:', error, errorInfo);
              }}
            >
              <AppContent />
            </ErrorBoundary>
          </AuthProvider>
        </ErrorBoundary>
      </LanguageProvider>
    </ErrorBoundary>
  );
}

export default App;