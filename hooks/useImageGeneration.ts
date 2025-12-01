import { useState } from 'react';
import { transformImage, analyzeImageStream } from '../services/gemini';
import { playMagic, playProcess, playError } from '../services/audio';
import { uploadToArchive } from '../services/archive';
import { extractPromptFromResponse } from '../utils/promptExtractor';
import { enhancePrompt } from '../utils/promptEnhancer';
import { ModeType, InfographicVariant } from '../components/ModeSelector';
import { analyzeLayout } from '../utils/layoutAnalyzer';
import { MangaPanelConfig } from '../components/MangaPanelConfig';

export const useImageGeneration = () => {
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [logContent, setLogContent] = useState<string>('');
  const [isLogActive, setIsLogActive] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [analyzing, setAnalyzing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const analyzeImage = async (preview: string) => {
    if (!preview) return;
    playMagic();
    setAnalyzing(true);
    setError(null);
    setLogContent('');
    setIsLogActive(true);
    setPrompt('');

    try {
      let fullResponse = '';
      await analyzeImageStream(preview, (chunk) => {
        setLogContent((prev: string) => prev + chunk);
        fullResponse += chunk;
      });

      // Extract the final prompt from the structured response
      const extractedPrompt = extractPromptFromResponse(fullResponse);
      setPrompt(extractedPrompt);
    } catch (err) {
      playError();
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      setLogContent((prev: string) => prev + '\n\n[SYSTEM ERROR]: UPLINK_LOST');
      console.error('Analysis error:', errorMessage);
    } finally {
      setAnalyzing(false);
    }
  };

  const generateImage = async (
    preview: string,
    customPrompt: string,
    logContent: string,
    t: any,
    mode?: ModeType,
    variant?: InfographicVariant,
    mangaPanelConfig?: MangaPanelConfig
  ) => {
    if (!preview) return;
    playProcess();
    setLoading(true);
    setError(null);

    try {
      // Perform layout analysis for infographic mode
      let layoutAnalysis;
      if (mode === 'infographic') {
        layoutAnalysis = analyzeLayout(logContent, customPrompt);
      }

      // Enhance prompt using the prompt enhancer utility with layout analysis
      const finalPrompt = enhancePrompt({
        customPrompt,
        logContent,
        mode,
        variant,
        layoutAnalysis,
        mangaPanelConfig,
      });

      const result = await transformImage(preview, finalPrompt);
      setGeneratedImage(result);

      // Upload to archive in the background
      uploadToArchive(result).catch((err) => {
        const errorMessage = err instanceof Error ? err.message : 'Unknown archive error';
        console.warn('Archive upload failed (non-blocking):', errorMessage);
      });
    } catch (err) {
      playError();
      const errorMessage = err instanceof Error ? err.message : t.unknownError;
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setGeneratedImage(null);
    setPrompt('');
    setLogContent('');
    setIsLogActive(false);
    setError(null);
  };

  return {
    generatedImage,
    prompt,
    logContent,
    isLogActive,
    loading,
    analyzing,
    error,
    analyzeImage,
    generateImage,
    reset,
  };
};

