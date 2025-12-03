import React, { useState, useEffect } from 'react';
import { useFileUpload } from '../hooks/useFileUpload';
import { useImageGeneration } from '../hooks/useImageGeneration';
import { playClick, playSuccess } from '../services/audio';
import { StudioView } from './StudioView';
import { OutputView } from './OutputView';
import { Language, translations } from '../utils/translations';
import { InfographicVariant, InfographicIntensity } from './ModeSelector';

type TranslationKeys = typeof translations.en;

export const MemeStudio: React.FC = () => {
  const [language, setLanguage] = useState<Language>('en');
  const [view, setView] = useState<'studio' | 'output'>('studio');
  const [variant, setVariant] = useState<InfographicVariant>('kawaii');
  const [intensity, setIntensity] = useState<InfographicIntensity>(1);

  const t: TranslationKeys = translations[language] as TranslationKeys;

  const { file, preview, fileInputRef, handleFileChange, resetFile } = useFileUpload();
  const {
    generatedImage,
    prompt,
    logContent,
    isLogActive,
    loading,
    analyzing,
    error,
    analyzeImage,
    generateImage,
    reset: resetGeneration,
  } = useImageGeneration();

  // Removed mode-specific logic - only infographic mode supported

  // Play success sound when generation finishes
  useEffect(() => {
    if (view === 'output' && generatedImage && !loading) {
      playSuccess();
    }
  }, [generatedImage, view, loading]);

  const toggleLanguage = () => {
    playClick();
    setLanguage((prev: Language) => prev === 'en' ? 'jp' : 'en');
  };

  const handleAnalyze = async () => {
    if (!preview) return;
    await analyzeImage(preview);
  };

  const handleGenerate = async () => {
    if (!preview) return;
    setView('output');
    await generateImage(preview, prompt, logContent, t, variant, intensity);
  };

  const handleStartOver = () => {
    playClick();
    setView('studio');
    resetFile();
    resetGeneration();
  };

  const handleBackToStudio = () => {
    setView('studio');
  };

  if (view === 'output') {
    return (
      <OutputView
        generatedImage={generatedImage}
        loading={loading}
        error={error}
        onStartOver={handleStartOver}
        onBackToStudio={handleBackToStudio}
        language={language}
        t={t}
      />
    );
  }

  return (
    <StudioView
      preview={preview}
      fileInputRef={fileInputRef as React.RefObject<HTMLInputElement | null>}
      onFileChange={handleFileChange}
      onAnalyze={handleAnalyze}
      onGenerate={handleGenerate}
      analyzing={analyzing}
      loading={loading}
      logContent={logContent}
      isLogActive={isLogActive}
      prompt={prompt}
      variant={variant}
      intensity={intensity}
      onVariantChange={setVariant}
      onIntensityChange={setIntensity}
      t={t}
    />
  );
};
