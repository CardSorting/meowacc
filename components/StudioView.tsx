import React, { useEffect, useState } from 'react';
import { ModeType, InfographicVariant, InfographicIntensity } from './ModeSelector';
import { MangaPanelConfig as MangaPanelConfigType } from './MangaPanelConfig';
import { playClick } from '../services/audio';
import { Step1Upload } from './steps/Step1Upload';
import { Step2Analyze } from './steps/Step2Analyze';
import { Step3Generate } from './steps/Step3Generate';

interface StudioViewProps {
  preview: string | null;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onAnalyze: () => void;
  onGenerate: () => void;
  analyzing: boolean;
  loading: boolean;
  logContent: string;
  isLogActive: boolean;
  prompt?: string;
  mode: ModeType;
  variant: InfographicVariant;
  intensity?: InfographicIntensity;
  onModeChange: (mode: ModeType) => void;
  onVariantChange: (variant: InfographicVariant) => void;
  onIntensityChange?: (intensity: InfographicIntensity) => void;
  mangaPanelConfig?: MangaPanelConfigType;
  onMangaPanelConfigChange?: (config: MangaPanelConfigType) => void;
  t: any;
}

export const StudioView: React.FC<StudioViewProps> = ({
  preview,
  fileInputRef,
  onFileChange,
  onAnalyze,
  onGenerate,
  analyzing,
  loading,
  logContent,
  isLogActive,
  prompt,
  mode,
  variant,
  intensity,
  onModeChange,
  onVariantChange,
  onIntensityChange,
  mangaPanelConfig,
  onMangaPanelConfigChange,
  t,
}) => {
  // Step wizard state
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [userNavigated, setUserNavigated] = useState<boolean>(false); // Track if user manually navigated
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const totalSteps = 3;

  // Step validation
  const canProceedToStep2 = !!preview && !analyzing && !loading;
  const canProceedToStep3 = !!preview && !!logContent && !analyzing && !loading;
  const canGoBack = !analyzing && !loading; // Prevent navigation during operations

  // Auto-advance to step 2 when image is uploaded (only if user hasn't manually navigated)
  useEffect(() => {
    if (preview && currentStep === 1 && !userNavigated) {
      const timer = setTimeout(() => {
        setIsTransitioning(true);
        requestAnimationFrame(() => {
          setTimeout(() => {
            setCurrentStep(2);
            requestAnimationFrame(() => {
              setIsTransitioning(false);
            });
          }, 100); // Faster transition for auto-advance
        });
      }, 600); // Reduced delay for more responsive feel
      return () => clearTimeout(timer);
    }
  }, [preview, currentStep, userNavigated]);

  // Auto-advance to step 3 when analysis completes (only if user hasn't manually navigated)
  useEffect(() => {
    if (logContent && !analyzing && currentStep === 2 && !userNavigated) {
      const timer = setTimeout(() => {
        setIsTransitioning(true);
        requestAnimationFrame(() => {
          setTimeout(() => {
            setCurrentStep(3);
            requestAnimationFrame(() => {
              setIsTransitioning(false);
            });
          }, 100); // Faster transition for auto-advance
        });
      }, 800); // Reduced delay for more responsive feel
      return () => clearTimeout(timer);
    }
  }, [logContent, analyzing, currentStep, userNavigated]);

  // Reset user navigated flag when operations complete
  // Only reset for step 2 to allow auto-advance to step 3 after analysis completes
  // Never reset for step 1 - once user manually navigates back, they stay in control
  useEffect(() => {
    if (!analyzing && !loading) {
      // Only reset for step 2 to allow natural progression to step 3
      // Don't reset for step 1 - prevents auto-advance after user goes back
      if (currentStep === 2 && logContent && !analyzing) {
        setUserNavigated(false);
      }
    }
  }, [analyzing, loading, currentStep, logContent]);

  const handleNext = () => {
    if (!canProceedToStep2 && currentStep === 1) return;
    if (!canProceedToStep3 && currentStep === 2) return;
    if (analyzing || loading) return; // Prevent navigation during operations

    playClick();
    setUserNavigated(true); // Mark as user-initiated navigation
    
    // Immediate visual feedback
    setIsTransitioning(true);
    // Use requestAnimationFrame for smoother, faster transitions
    requestAnimationFrame(() => {
      setTimeout(() => {
        if (currentStep < totalSteps) {
          if (currentStep === 1 && canProceedToStep2) {
            setCurrentStep(2);
          } else if (currentStep === 2 && canProceedToStep3) {
            setCurrentStep(3);
          }
        }
        // Clear transition state after a brief delay for smooth visual transition
        requestAnimationFrame(() => {
          setIsTransitioning(false);
        });
      }, 100); // Reduced from 200ms for faster response
    });
  };

  const handleBack = () => {
    if (!canGoBack) {
      // Show warning if trying to navigate during operation
      playClick();
      return;
    }

    playClick();
    setUserNavigated(true); // Mark as user-initiated navigation
    
    // Immediate visual feedback
    setIsTransitioning(true);
    // Use requestAnimationFrame for smoother, faster transitions
    requestAnimationFrame(() => {
      setTimeout(() => {
        if (currentStep > 1) {
          setCurrentStep(currentStep - 1);
        }
        // Clear transition state after a brief delay for smooth visual transition
        requestAnimationFrame(() => {
          setIsTransitioning(false);
        });
      }, 100); // Reduced from 200ms for faster response
    });
  };

  // Prevent navigation during critical operations
  const isOperationInProgress = analyzing || loading;

  return (
    <div className="flex flex-col h-full bg-[#f0f0f0] overflow-hidden">
      {/* Menu Bar */}
      <div className="flex bg-win-gray border-b border-white shadow-sm px-1 py-0.5 gap-2 text-sm font-pixel select-none shrink-0 items-center justify-between">
        <div className="flex gap-2">
          <span className="underline cursor-pointer hover:bg-blue-800 hover:text-white px-1">{t.file}</span>
          <span className="underline cursor-pointer hover:bg-blue-800 hover:text-white px-1">{t.edit}</span>
          <span className="underline cursor-pointer hover:bg-blue-800 hover:text-white px-1">{t.view}</span>
          <span className="underline cursor-pointer hover:bg-blue-800 hover:text-white px-1">{t.help}</span>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-win-gray p-1 border-b border-gray-400 flex gap-2 shrink-0 overflow-x-auto">
        <button className="w-8 h-8 border border-gray-400 bg-win-light flex items-center justify-center active:border-black active:bg-gray-200">💾</button>
        <button className="w-8 h-8 border border-gray-400 bg-win-light flex items-center justify-center active:border-black active:bg-gray-200">🖨️</button>
        <div className="w-[1px] bg-gray-400 h-full mx-1"></div>
        <button className="w-8 h-8 border border-gray-400 bg-win-light flex items-center justify-center active:border-black active:bg-gray-200">✨</button>
      </div>

      {/* Address Bar with Step Progress */}
      <div className="bg-win-gray px-2 py-1 flex items-center gap-2 font-pixel shrink-0 text-sm md:text-base border-b border-gray-400">
        <span>{t.addressLabel}</span>
        <div className="flex-1 bg-white border border-gray-500 inset-shadow px-1 h-6 flex items-center overflow-hidden whitespace-nowrap">
          {t.addressPath}
        </div>
        {/* Step Progress Indicator - Enhanced with Click Navigation */}
        <div className="flex items-center gap-1.5 px-2">
          {[1, 2, 3].map((step) => {
            const isActive = currentStep === step;
            const isComplete = currentStep > step;
            const stepLabels = ['Upload', 'Analyze', 'Generate'];
            const canNavigateToStep = 
              (step === 1) || 
              (step === 2 && preview) || 
              (step === 3 && preview && logContent);
            const isLocked = !canNavigateToStep && !isActive && !isComplete;
            
            return (
              <div
                key={step}
                className="flex items-center gap-1"
              >
                <button
                  onClick={() => {
                    if (canNavigateToStep && !isOperationInProgress && step !== currentStep) {
                      playClick();
                      setUserNavigated(true);
                      setIsTransitioning(true);
                      requestAnimationFrame(() => {
                        setTimeout(() => {
                          setCurrentStep(step);
                          requestAnimationFrame(() => {
                            setIsTransitioning(false);
                          });
                        }, 100);
                      });
                    }
                  }}
                  disabled={isLocked || isOperationInProgress || step === currentStep}
                  className={`
                    flex items-center gap-1 transition-all
                    ${canNavigateToStep && !isOperationInProgress && step !== currentStep
                      ? 'cursor-pointer hover:opacity-80'
                      : 'cursor-default'}
                  `}
                  title={
                    isLocked 
                      ? `Step ${step}: ${stepLabels[step - 1]} (Locked - Complete previous steps)`
                      : isActive
                      ? `Step ${step}: ${stepLabels[step - 1]} (Current)`
                      : isComplete
                      ? `Step ${step}: ${stepLabels[step - 1]} (Complete - Click to return)`
                      : `Step ${step}: ${stepLabels[step - 1]} (Click to navigate)`
                  }
                >
                  <div
                    className={`
                      w-3 h-3 rounded-full transition-all duration-150 border-2 relative
                      ${isActive
                        ? 'bg-blue-600 border-blue-700 scale-110'
                        : isComplete
                        ? 'bg-green-600 border-green-700'
                        : isLocked
                        ? 'bg-gray-200 border-gray-300'
                        : 'bg-gray-300 border-gray-400'}
                      ${isActive && (analyzing || loading) ? 'animate-pulse' : ''}
                    `}
                  >
                    {isComplete && (
                      <span className="absolute inset-0 flex items-center justify-center text-[8px] text-white">
                        ✓
                      </span>
                    )}
                    {isLocked && (
                      <span className="absolute inset-0 flex items-center justify-center text-[8px] text-gray-400">
                        🔒
                      </span>
                    )}
                  </div>
                  {isActive && (
                    <span className="text-[10px] font-pixel text-blue-700 font-bold hidden sm:inline">
                      {stepLabels[step - 1]}
                      {(step === 2 && analyzing) || (step === 3 && loading) ? '...' : ''}
                    </span>
                  )}
                </button>
              </div>
            );
          })}
        </div>
        <span className="text-green-600 cursor-pointer">{t.go}</span>
      </div>

      {/* Main Split View */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Left Sidebar */}
        <div className="md:w-48 bg-white border-r border-gray-400 flex md:flex-col overflow-x-auto md:overflow-y-auto shrink-0 p-1 md:p-2 gap-1 md:gap-2">
          {/* Upload Image */}
          <div 
            onClick={() => {
              playClick();
              fileInputRef.current?.click();
            }}
            className="flex items-center gap-2 p-1 hover:bg-blue-600 hover:text-white cursor-pointer group rounded-sm min-w-[100px] md:min-w-0 transition-colors"
          >
            <span className="text-xl">📂</span>
            <span className="font-pixel text-sm truncate">{t.myPictures}</span>
          </div>
          
          {/* Viral Influencer Mode (Default General-Purpose Transformation) */}
          <div 
            onClick={() => {
              playClick();
              onModeChange('standard');
            }}
            className={`flex items-center gap-2 p-1 cursor-pointer group rounded-sm min-w-[100px] md:min-w-0 transition-colors ${
              mode === 'standard' 
                ? 'bg-blue-600 text-white' 
                : 'hover:bg-blue-600 hover:text-white'
            }`}
          >
            <span className="text-xl">🐈</span>
            <span className="font-pixel text-sm truncate">{t.nekomimiGen}</span>
          </div>
          
          {/* Infographic Mode */}
          <div 
            onClick={() => {
              playClick();
              onModeChange('infographic');
            }}
            className={`flex items-center gap-2 p-1 cursor-pointer group rounded-sm min-w-[100px] md:min-w-0 transition-colors ${
              mode === 'infographic' 
                ? 'bg-blue-600 text-white' 
                : 'hover:bg-blue-600 hover:text-white'
            }`}
          >
            <span className="text-xl">📊</span>
            <span className="font-pixel text-sm truncate">{t.infographicMode}</span>
          </div>
          
          {/* Manga Panel Mode */}
          <div 
            onClick={() => {
              playClick();
              onModeChange('manga-panel');
            }}
            className={`flex items-center gap-2 p-1 cursor-pointer group rounded-sm min-w-[100px] md:min-w-0 transition-colors ${
              mode === 'manga-panel' 
                ? 'bg-blue-600 text-white' 
                : 'hover:bg-blue-600 hover:text-white'
            }`}
          >
            <span className="text-xl">📖</span>
            <span className="font-pixel text-sm truncate">{t.mangaPanelMode}</span>
          </div>
          
          {/* Meme Mode */}
          <div 
            onClick={() => {
              playClick();
              onModeChange('meme');
            }}
            className={`flex items-center gap-2 p-1 cursor-pointer group rounded-sm min-w-[100px] md:min-w-0 transition-colors ${
              mode === 'meme' 
                ? 'bg-blue-600 text-white' 
                : 'hover:bg-blue-600 hover:text-white'
            }`}
          >
            <span className="text-xl">😂</span>
            <span className="font-pixel text-sm truncate">{t.memeMode}</span>
          </div>
        </div>

        {/* Right Content Area - Step Wizard */}
        <div className="flex-1 bg-[#f0f0f0] p-4 md:p-6 overflow-y-auto flex flex-col gap-4 relative">
          {/* Operation Blocker Overlay - No blur on step 2 to focus on Brain Log */}
          {isOperationInProgress && currentStep !== 2 && (
            <div className="absolute inset-0 bg-black/30 backdrop-blur-sm z-30 flex items-center justify-center pointer-events-auto">
              <div className="bg-white border-2 border-gray-400 px-6 py-4 shadow-2xl max-w-sm mx-4">
                <div className="flex items-center gap-3 mb-2">
                  <span className="animate-spin text-2xl">⚙️</span>
                  <div>
                    <div className="font-pixel font-bold text-base text-gray-800">
                      {loading ? 'Generating Image...' : 'Processing...'}
                    </div>
                    <div className="text-[10px] font-pixel text-gray-600 mt-0.5">
                      {loading ? 'Creating your transformed image' : 'Please wait'}
                    </div>
                  </div>
                </div>
                <div className="w-full h-2 bg-gray-200 border border-gray-300 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-blue-500 to-blue-600 animate-pulse" style={{ width: '60%' }}></div>
                </div>
                <p className="text-[10px] font-pixel text-gray-500 mt-2 text-center">
                  Navigation is disabled during this operation
                </p>
              </div>
            </div>
          )}

          <div className={`z-10 flex flex-col gap-4 h-full transition-all duration-150 ease-out will-change-transform ${isTransitioning ? 'opacity-50 translate-x-1' : 'opacity-100 translate-x-0'}`}>
            {/* Step 1: Upload Image + System Properties */}
            {currentStep === 1 && (
              <>
                <Step1Upload
                  preview={preview}
                  fileInputRef={fileInputRef}
                  onFileChange={onFileChange}
                  mode={mode}
                  variant={variant}
                  intensity={intensity}
                  onModeChange={onModeChange}
                  onVariantChange={onVariantChange}
                  onIntensityChange={onIntensityChange}
                  mangaPanelConfig={mangaPanelConfig}
                  onMangaPanelConfigChange={onMangaPanelConfigChange}
                  logContent={logContent}
                  prompt={prompt}
                  totalSteps={totalSteps}
                  t={t}
                />
                {/* Navigation */}
                <div className="flex justify-end gap-2 max-w-5xl mx-auto w-full">
                  <button
                    onClick={handleNext}
                    disabled={!canProceedToStep2 || isOperationInProgress}
                    className={`
                      px-6 py-2.5 border border-gray-400 font-pixel font-bold text-sm transition-all shadow-sm
                      ${canProceedToStep2 && !isOperationInProgress
                        ? 'bg-blue-600 text-white border-blue-700 hover:bg-blue-700 active:bg-blue-800 hover:shadow-md'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'}
                    `}
                  >
                    {isOperationInProgress 
                      ? 'Processing...' 
                      : canProceedToStep2 
                        ? 'Continue to Analysis →' 
                        : 'Upload Image First'}
                  </button>
                </div>
              </>
            )}

            {/* Step 2: Analyze */}
            {currentStep === 2 && (
              <>
                <Step2Analyze
                  preview={preview}
                  analyzing={analyzing}
                  logContent={logContent}
                  isLogActive={isLogActive}
                  onAnalyze={onAnalyze}
                  totalSteps={totalSteps}
                  t={t}
                />
                {/* Navigation */}
                <div className="flex justify-between gap-2 max-w-5xl mx-auto w-full">
                  <button
                    onClick={handleBack}
                    disabled={!canGoBack}
                    className={`
                      px-6 py-2.5 border border-gray-400 font-pixel font-bold text-sm shadow-sm transition-all
                      ${canGoBack
                        ? 'bg-[#e0e0e0] text-gray-700 hover:bg-gray-300 active:bg-gray-400'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'}
                    `}
                  >
                    {analyzing ? '⏳ Analyzing...' : '← Back to Upload'}
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={!canProceedToStep3 || isOperationInProgress}
                    className={`
                      px-6 py-2.5 border border-gray-400 font-pixel font-bold text-sm transition-all shadow-sm
                      ${canProceedToStep3 && !isOperationInProgress
                        ? 'bg-blue-600 text-white border-blue-700 hover:bg-blue-700 active:bg-blue-800 hover:shadow-md'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'}
                    `}
                  >
                    {isOperationInProgress
                      ? 'Processing...'
                      : canProceedToStep3
                        ? 'Continue to Generate →'
                        : analyzing
                          ? 'Analysis in Progress...'
                          : 'Complete Analysis First'}
                  </button>
                </div>
              </>
            )}

            {/* Step 3: Generate */}
            {currentStep === 3 && (
              <>
                <Step3Generate
                  preview={preview}
                  loading={loading}
                  analyzing={analyzing}
                  logContent={logContent}
                  isLogActive={isLogActive}
                  onGenerate={onGenerate}
                  totalSteps={totalSteps}
                  t={t}
                />
                {/* Navigation */}
                <div className="flex justify-between gap-2 max-w-5xl mx-auto w-full">
                  <button
                    onClick={handleBack}
                    disabled={!canGoBack}
                    className={`
                      px-6 py-2.5 border border-gray-400 font-pixel font-bold text-sm shadow-sm transition-all
                      ${canGoBack
                        ? 'bg-[#e0e0e0] text-gray-700 hover:bg-gray-300 active:bg-gray-400'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'}
                    `}
                  >
                    {loading ? '⏳ Generating...' : '← Back to Analysis'}
                  </button>
                  {loading && (
                    <div className="flex items-center gap-2 px-4 py-2.5 bg-blue-50 border border-blue-200">
                      <span className="animate-spin text-sm">⚙️</span>
                      <span className="text-xs font-pixel text-blue-800 font-bold">
                        Generation in progress...
                      </span>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <div className="bg-win-gray border-t border-white shadow-out px-2 py-0.5 text-xs font-pixel flex gap-4 shrink-0">
        <span className="flex-1">{t.ready}</span>
        <div className="border border-gray-400 shadow-in px-2 w-24 bg-white hidden sm:block">{t.mem}</div>
        <div className="border border-gray-400 shadow-in px-2 w-16 bg-white hidden sm:block">{t.caps}</div>
      </div>
    </div>
  );
};

