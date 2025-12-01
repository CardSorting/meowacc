import React, { useEffect, useState } from 'react';
import { ModeType, InfographicVariant } from './ModeSelector';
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
  onModeChange: (mode: ModeType) => void;
  onVariantChange: (variant: InfographicVariant) => void;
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
  onModeChange,
  onVariantChange,
  mangaPanelConfig,
  onMangaPanelConfigChange,
  t,
}) => {
  // Step wizard state
  const [currentStep, setCurrentStep] = useState<number>(1);
  const totalSteps = 3;

  // Step validation
  const canProceedToStep2 = !!preview;
  const canProceedToStep3 = !!preview && !!logContent && !analyzing;

  // Auto-advance to step 2 when image is uploaded
  useEffect(() => {
    if (preview && currentStep === 1) {
      setCurrentStep(2);
    }
  }, [preview, currentStep]);

  // Auto-advance to step 3 when analysis completes
  useEffect(() => {
    if (logContent && !analyzing && currentStep === 2) {
      setCurrentStep(3);
    }
  }, [logContent, analyzing, currentStep]);

  const handleNext = () => {
    playClick();
    if (currentStep < totalSteps) {
      if (currentStep === 1 && canProceedToStep2) {
        setCurrentStep(2);
      } else if (currentStep === 2 && canProceedToStep3) {
        setCurrentStep(3);
      }
    }
  };

  const handleBack = () => {
    playClick();
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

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
        {/* Step Progress Indicator */}
        <div className="flex items-center gap-2 px-2">
          {[1, 2, 3].map((step) => (
            <div
              key={step}
              className={`
                w-2 h-2 rounded-full transition-all
                ${currentStep >= step
                  ? 'bg-blue-600'
                  : 'bg-gray-300'}
              `}
              title={`Step ${step}`}
            />
          ))}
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
          <div className="z-10 flex flex-col gap-4 h-full">
            {/* Step 1: Upload Image + System Properties */}
            {currentStep === 1 && (
              <>
                <Step1Upload
                  preview={preview}
                  fileInputRef={fileInputRef}
                  onFileChange={onFileChange}
                  mode={mode}
                  variant={variant}
                  onModeChange={onModeChange}
                  onVariantChange={onVariantChange}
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
                    disabled={!canProceedToStep2}
                    className={`
                      px-4 py-2 border border-gray-400 font-pixel font-bold text-sm transition-all
                      ${canProceedToStep2
                        ? 'bg-blue-600 text-white border-blue-700 hover:bg-blue-700 active:bg-blue-800'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'}
                    `}
                  >
                    Next →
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
                    className="px-4 py-2 border border-gray-400 font-pixel font-bold text-sm bg-[#e0e0e0] text-gray-700 hover:bg-gray-300 active:bg-gray-400"
                  >
                    ← Back
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={!canProceedToStep3}
                    className={`
                      px-4 py-2 border border-gray-400 font-pixel font-bold text-sm transition-all
                      ${canProceedToStep3
                        ? 'bg-blue-600 text-white border-blue-700 hover:bg-blue-700 active:bg-blue-800'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'}
                    `}
                  >
                    Next →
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
                    className="px-4 py-2 border border-gray-400 font-pixel font-bold text-sm bg-[#e0e0e0] text-gray-700 hover:bg-gray-300 active:bg-gray-400"
                  >
                    ← Back
                  </button>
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

