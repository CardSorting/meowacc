import { useState } from 'react';
import { transformImage, analyzeImageStream } from '../services/gemini';
import { playMagic, playProcess, playError } from '../services/audio';
import { uploadToArchive } from '../services/archive';
import { extractPromptFromResponse } from '../utils/promptExtractor';
import { enhancePrompt } from '../utils/promptEnhancer';
import { getModeKeywords } from '../utils/promptEnhancers/promptValidation';
import { ModeType, InfographicVariant, InfographicIntensity } from '../components/ModeSelector';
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
    mangaPanelConfig?: MangaPanelConfig,
    intensity?: InfographicIntensity
  ) => {
    if (!preview) return;
    playProcess();
    setLoading(true);
    setError(null);

    try {
      // Validate and normalize mode
      const validModes: ModeType[] = ['standard', 'infographic', 'manga-panel', 'meme'];
      const normalizedMode: ModeType = (mode && validModes.includes(mode)) ? mode : 'standard';
      
      // Log mode for debugging
      if (mode !== normalizedMode) {
        console.warn(`[generateImage] Invalid mode "${mode}", defaulting to "standard"`);
      }
      console.log(`[generateImage] Using mode: ${normalizedMode}, variant: ${variant || 'default'}`);

      // Perform layout analysis for infographic mode
      let layoutAnalysis;
      if (normalizedMode === 'infographic') {
        layoutAnalysis = analyzeLayout(logContent, customPrompt);
      }

      // Enhance prompt using the prompt enhancer utility with layout analysis
      const finalPrompt = enhancePrompt({
        customPrompt,
        logContent,
        mode: normalizedMode, // Use normalized mode
        variant,
        layoutAnalysis,
        mangaPanelConfig,
        intensity,
      });
      
      // Validate prompt contains mode indicators before sending
      const keywords = getModeKeywords(normalizedMode);
      const hasModeKeyword = keywords.some(kw => finalPrompt.toUpperCase().includes(kw.toUpperCase()));
      
      if (!hasModeKeyword) {
        console.error(`[generateImage] ⚠️ CRITICAL: Prompt missing mode indicators for "${normalizedMode}"!`);
        console.error(`[generateImage] Prompt preview (first 500 chars):`);
        console.error(finalPrompt.substring(0, 500));
        console.error(`[generateImage] Looking for keywords:`, keywords);
      } else {
        console.log(`[generateImage] ✓ Prompt validated - contains strong mode indicators for "${normalizedMode}"`);
        // Log which keyword was found
        const foundKeyword = keywords.find(kw => finalPrompt.toUpperCase().includes(kw.toUpperCase()));
        if (foundKeyword) {
          console.log(`[generateImage] Found mode indicator: "${foundKeyword}"`);
        }
      }
      
      console.log(`[generateImage] Generated prompt length: ${finalPrompt.length} characters`);
      console.log(`[generateImage] Sending to API with mode: ${normalizedMode}, variant: ${variant || 'default'}`);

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

