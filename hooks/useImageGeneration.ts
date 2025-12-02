import { useState, useRef } from 'react';
import { playMagic, playProcess, playError } from '../services/audio';
import { uploadToArchive } from '../services/archive';
import { extractPromptFromResponse } from '../utils/promptExtractor';
import { enhancePrompt } from '../utils/promptEnhancer';
import { getModeKeywords } from '../utils/promptEnhancers/promptValidation';
import { ModeType, InfographicVariant, InfographicIntensity } from '../components/ModeSelector';
import { analyzeLayout } from '../utils/layoutAnalyzer';
import { MangaPanelConfig } from '../components/MangaPanelConfig';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://api.meowacc.com';

export const useImageGeneration = () => {
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [logContent, setLogContent] = useState<string>('');
  const [isLogActive, setIsLogActive] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [analyzing, setAnalyzing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [queuePosition, setQueuePosition] = useState<number | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  // Poll job status
  const pollJobStatus = async (
    jobId: string,
    onUpdate?: (status: any) => void
  ): Promise<any> => {
    const pollInterval = 2000; // 2 seconds
    const maxAttempts = 300; // 10 minutes max

    for (let i = 0; i < maxAttempts; i++) {
      // Check if cancelled
      if (abortControllerRef.current?.signal.aborted) {
        throw new Error('Job cancelled');
      }

      try {
        const response = await fetch(`${API_BASE_URL}/v1/ai/jobs/${jobId}`);
        if (!response.ok) {
          throw new Error(`Failed to get job status: ${response.statusText}`);
        }

        const status = await response.json();

        if (onUpdate) {
          onUpdate(status);
        }

        if (status.status === 'completed') {
          return status;
        } else if (status.status === 'failed') {
          throw new Error(status.error || 'Job failed');
        } else if (status.status === 'cancelled') {
          throw new Error('Job cancelled');
        }

        // Wait before next poll
        await new Promise((resolve) => setTimeout(resolve, pollInterval));
      } catch (err) {
        if (err instanceof Error && err.message === 'Job cancelled') {
          throw err;
        }
        // Retry on network errors
        await new Promise((resolve) => setTimeout(resolve, pollInterval));
      }
    }

    throw new Error('Job timeout');
  };

  const analyzeImage = async (preview: string) => {
    if (!preview) return;

    // Cancel previous request
    abortControllerRef.current?.abort();
    abortControllerRef.current = new AbortController();

    playMagic();
    setAnalyzing(true);
    setError(null);
    setLogContent('');
    setIsLogActive(true);
    setPrompt('');
    setQueuePosition(null);

    try {
      // Submit job
      const response = await fetch(`${API_BASE_URL}/v1/ai/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: preview }),
        signal: abortControllerRef.current.signal,
      });

      if (!response.ok) {
        throw new Error(`Failed to submit job: ${response.statusText}`);
      }

      const { jobId, estimatedWait, queuePosition: initialQueuePosition } = await response.json();
      setQueuePosition(initialQueuePosition);

      if (initialQueuePosition > 0) {
        setLogContent(`Queue position: ${initialQueuePosition}\nEstimated wait: ~${Math.ceil(estimatedWait / 1000)}s\nWaiting...`);
      } else {
        setLogContent('Processing...');
      }

      // Poll for result
      const result = await pollJobStatus(jobId, (status) => {
        if (status.queuePosition !== undefined) {
          setQueuePosition(status.queuePosition);
          if (status.queuePosition > 0) {
            setLogContent(`Queue position: ${status.queuePosition}\nWaiting...`);
          } else if (status.status === 'processing') {
            setLogContent('Analyzing image...');
          }
        }
      });

      if (result.status === 'completed' && result.result?.analysis) {
        setLogContent(result.result.analysis);
        const extractedPrompt = extractPromptFromResponse(result.result.analysis);
        setPrompt(extractedPrompt);
        setQueuePosition(null);
      } else {
        throw new Error(result.error || 'Analysis failed');
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return; // Cancelled, don't show error
      }
      playError();
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      setLogContent((prev: string) => prev + '\n\n[SYSTEM ERROR]: UPLINK_LOST');
      console.error('Analysis error:', errorMessage);
    } finally {
      setAnalyzing(false);
      setQueuePosition(null);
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

    // Cancel previous request
    abortControllerRef.current?.abort();
    abortControllerRef.current = new AbortController();

    playProcess();
    setLoading(true);
    setError(null);
    setQueuePosition(null);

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
        mode: normalizedMode,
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
      } else {
        console.log(`[generateImage] ✓ Prompt validated - contains strong mode indicators for "${normalizedMode}"`);
      }
      
      console.log(`[generateImage] Generated prompt length: ${finalPrompt.length} characters`);

      // Submit job
      const response = await fetch(`${API_BASE_URL}/v1/ai/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image: preview,
          prompt: finalPrompt,
          mode: normalizedMode,
          variant,
          intensity,
          mangaPanelConfig,
        }),
        signal: abortControllerRef.current.signal,
      });

      if (!response.ok) {
        throw new Error(`Failed to submit job: ${response.statusText}`);
      }

      const { jobId, estimatedWait, queuePosition: initialQueuePosition } = await response.json();
      setQueuePosition(initialQueuePosition);

      // Poll for result
      const result = await pollJobStatus(jobId, (status) => {
        if (status.queuePosition !== undefined) {
          setQueuePosition(status.queuePosition);
        }
      });

      if (result.status === 'completed' && result.result?.image) {
        setGeneratedImage(result.result.image);

        // Upload to archive in the background
        uploadToArchive(result.result.image).catch((err) => {
          const errorMessage = err instanceof Error ? err.message : 'Unknown archive error';
          console.warn('Archive upload failed (non-blocking):', errorMessage);
        });
      } else {
        throw new Error(result.error || 'Generation failed');
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return; // Cancelled, don't show error
      }
      playError();
      const errorMessage = err instanceof Error ? err.message : t.unknownError;
      setError(errorMessage);
    } finally {
      setLoading(false);
      setQueuePosition(null);
    }
  };

  const reset = () => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setGeneratedImage(null);
    setPrompt('');
    setLogContent('');
    setIsLogActive(false);
    setError(null);
    setQueuePosition(null);
  };

  return {
    generatedImage,
    prompt,
    logContent,
    isLogActive,
    loading,
    analyzing,
    error,
    queuePosition,
    analyzeImage,
    generateImage,
    reset,
  };
};

