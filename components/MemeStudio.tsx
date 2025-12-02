import React, { useState, useEffect } from 'react';
import { useFileUpload } from '../hooks/useFileUpload';
import { useImageGeneration } from '../hooks/useImageGeneration';
import { playClick, playSuccess } from '../services/audio';
import { StudioView } from './StudioView';
import { OutputView } from './OutputView';
import { Language, translations } from '../utils/translations';
import { ModeType, InfographicVariant, InfographicIntensity } from './ModeSelector';
import { MangaPanelConfig as MangaPanelConfigType } from './MangaPanelConfig';

type TranslationKeys = typeof translations.en;

export const MemeStudio: React.FC = () => {
  const [language, setLanguage] = useState<Language>('en');
  const [view, setView] = useState<'studio' | 'output'>('studio');
  const [mode, setMode] = useState<ModeType>('standard');
  const [variant, setVariant] = useState<InfographicVariant>('kawaii');
  const [intensity, setIntensity] = useState<InfographicIntensity>(1);
  // Smart default: Start in automatic mode for hands-free operation
  const [mangaPanelConfig, setMangaPanelConfig] = useState<MangaPanelConfigType>({
    mode: 'automatic', // Default to automatic for hands-free experience
    panelCount: 1,
    layout: 'single',
    composition: 'mixed',
    speechBubbles: true, // Enable by default - works for most content
    actionLines: false,
    screenTones: false,
    variant: variant,
  });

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

  // Sync variant with manga panel config
  useEffect(() => {
    if (mode === 'manga-panel') {
      setMangaPanelConfig(prev => ({ ...prev, variant }));
    }
  }, [variant, mode]);

  // Auto-switch to manga-panel mode if content suggests it
  useEffect(() => {
    if (logContent && mode !== 'manga-panel') {
      const mangaIndicators = /(manga|comic|panel|strip|page|chibi|kawaii|anime|story|narrative)/i.test(logContent);
      const sequenceIndicators = /(step|stage|sequence|timeline|story|journey)/i.test(logContent);
      
      if (mangaIndicators || (sequenceIndicators && logContent.length > 200)) {
        // Suggest manga panel mode (but don't force - user can dismiss)
        // This could trigger a suggestion banner in the future
      }
    }
  }, [logContent, mode]);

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
    const configToUse = mode === 'manga-panel' ? mangaPanelConfig : undefined;
    const intensityToUse = mode === 'infographic' ? intensity : undefined;
    await generateImage(preview, prompt, logContent, t, mode, variant, configToUse, intensityToUse);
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
      mode={mode}
      variant={variant}
      intensity={intensity}
      onModeChange={setMode}
      onVariantChange={setVariant}
      onIntensityChange={setIntensity}
      mangaPanelConfig={mangaPanelConfig}
      onMangaPanelConfigChange={setMangaPanelConfig}
      t={t}
    />
  );
};
