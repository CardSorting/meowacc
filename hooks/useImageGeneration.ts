import { useState, useRef } from 'react';
import { playMagic, playProcess, playError } from '../services/audio';
import { uploadToArchive } from '../services/archive';
import { extractPromptFromResponse } from '../utils/promptExtractor';
import { InfographicVariant, InfographicIntensity, GenerateJobPayload } from '../src/types/prompts';
import { compressImage, cleanBase64, needsCompression } from '../utils/imageCompression';
import { authenticatedFetch } from '../lib/auth';
import { 
  safeJsonParse, 
  validateApiUrl, 
  isNetworkError,
  createResponseValidator,
  logApiCall 
} from '../utils/apiHelpers';

// Validate API URL on module load
const API_BASE_URL_ENV = import.meta.env.VITE_API_URL || 'https://api.meowacc.com';
const apiUrlValidation = validateApiUrl(API_BASE_URL_ENV);
if (!apiUrlValidation.valid) {
  console.error('Invalid API URL configuration:', apiUrlValidation.error);
  console.warn('Falling back to default API URL: https://api.meowacc.com');
}
const API_BASE_URL = apiUrlValidation.normalized || 'https://api.meowacc.com';

// Response validators
const analyzeJobResponseValidator = createResponseValidator<{ jobId: string; estimatedWait?: number; queuePosition?: number }>(['jobId']);
const generateJobResponseValidator = createResponseValidator<{ jobId: string; estimatedWait?: number; queuePosition?: number }>(['jobId']);
const jobStatusResponseValidator = createResponseValidator<{ status: string; result?: any; error?: string; queuePosition?: number }>(['status']);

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
  // OPTIMIZATION: Track in-flight requests to prevent duplicate submissions
  const inFlightRequestRef = useRef<Promise<any> | null>(null);

  // Poll job status with exponential backoff and adaptive intervals
  const pollJobStatus = async (
    jobId: string,
    onUpdate?: (status: any) => void,
    signal?: AbortSignal
  ): Promise<any> => {
    const initialInterval = 1000; // Start with 1 second
    const maxInterval = 10000; // Max 10 seconds between polls
    const minInterval = 500; // Min 500ms for active processing
    const maxAttempts = 600; // 10 minutes max (with adaptive intervals)
    
    let currentInterval = initialInterval;
    let consecutiveNoChange = 0;
    let lastQueuePosition: number | undefined = undefined;
    let lastStatus: string | undefined = undefined;

    for (let i = 0; i < maxAttempts; i++) {
      // Check if cancelled
      const abortSignal = signal || abortControllerRef.current?.signal;
      if (abortSignal?.aborted) {
        throw new Error('Job cancelled');
      }

      try {
        // OPTIMIZATION: Use lightweight mode for polling to reduce payload size
        // Only fetch full result when job is completed
        const isLightweight: boolean = lastStatus !== 'completed';
        const url: string = `${API_BASE_URL}/v1/ai/jobs/${jobId}${isLightweight ? '?lightweight=true' : ''}`;
        
        const response: Response = await fetch(url, {
          signal: abortSignal,
        });
        
        if (!response.ok) {
          // On 404, job might not exist yet - retry with backoff
          if (response.status === 404 && i < 5) {
            await new Promise((resolve) => setTimeout(resolve, 500));
            continue;
          }
          
          // Provide more helpful error message for 404
          if (response.status === 404) {
            throw new Error(`Job not found. The job may not have been created properly or may have expired.`);
          }
          
        // Try to extract error details from response using safe parsing
        let errorMessage = `Failed to get job status: ${response.statusText}`;
        
        const parseResult = await safeJsonParse<{ error?: string; message?: string }>(response, { logErrors: false });
        
        if (parseResult.success && parseResult.data) {
          const errorData = parseResult.data;
          if (errorData.error || errorData.message) {
            errorMessage = errorData.error || errorData.message || errorMessage;
          }
        } else if (parseResult.error) {
          errorMessage = parseResult.error;
        }
          
          throw new Error(errorMessage);
        }

        // Parse response safely
        const parseResult = await safeJsonParse<any>(response, { logErrors: false });
        
        if (!parseResult.success || !parseResult.data) {
          throw new Error(parseResult.error || 'Failed to parse job status response');
        }
        
        let status = parseResult.data;
        
        // If lightweight response indicates job completed, fetch full result
        if (isLightweight && status.status === 'completed' && status.hasResult) {
          const fullResponse: Response = await authenticatedFetch(`${API_BASE_URL}/v1/ai/jobs/${jobId}`, {
            signal: abortSignal,
          });
          if (fullResponse.ok) {
            const fullParseResult = await safeJsonParse<any>(fullResponse, { logErrors: false });
            if (fullParseResult.success && fullParseResult.data) {
              status = { ...status, ...fullParseResult.data };
            }
          }
        }

        if (onUpdate) {
          onUpdate(status);
        }

        // Adaptive polling: adjust interval based on job state
        if (status.status === 'processing') {
          // Job is processing - poll more frequently
          currentInterval = minInterval;
          consecutiveNoChange = 0;
        } else if (status.status === 'pending') {
          // Check if queue position changed
          if (status.queuePosition === lastQueuePosition && status.status === lastStatus) {
            consecutiveNoChange++;
            // Exponential backoff if nothing changed
            currentInterval = Math.min(
              initialInterval * Math.pow(1.2, consecutiveNoChange),
              maxInterval
            );
          } else {
            // Queue position changed - reset to faster polling
            currentInterval = initialInterval;
            consecutiveNoChange = 0;
          }
        }

        lastQueuePosition = status.queuePosition;
        lastStatus = status.status;

        if (status.status === 'completed') {
          return status;
        } else if (status.status === 'failed') {
          throw new Error(status.error || 'Job failed');
        } else if (status.status === 'cancelled') {
          throw new Error('Job cancelled');
        }

        // Wait before next poll with adaptive interval
        await new Promise((resolve) => setTimeout(resolve, Math.round(currentInterval)));
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          throw new Error('Job cancelled');
        }
        if (err instanceof Error && err.message === 'Job cancelled') {
          throw err;
        }
        // On network errors, use exponential backoff
        const backoffInterval = Math.min(
          initialInterval * Math.pow(2, Math.min(i, 5)),
          maxInterval
        );
        await new Promise((resolve) => setTimeout(resolve, backoffInterval));
      }
    }

    throw new Error('Job timeout');
  };

  const analyzeImage = async (preview: string) => {
    if (!preview) return;

    // OPTIMIZATION: Prevent duplicate requests - if a request is in flight, wait for it
    if (inFlightRequestRef.current) {
      try {
        await inFlightRequestRef.current;
      } catch {
        // Ignore errors from previous request
      }
      // Check if still analyzing (user might have cancelled)
      if (!analyzing) return;
    }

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

    // OPTIMIZATION: Track in-flight request to prevent duplicates
    const requestPromise = (async () => {
      try {
      // Compress image if needed before sending to reduce payload size
      let imageToSend = preview;
      if (needsCompression(preview, 500)) {
        try {
          imageToSend = await compressImage(preview, {
            maxWidth: 2048,
            maxHeight: 2048,
            quality: 0.85,
            format: 'jpeg',
            maxSizeKB: 500,
          });
        } catch (compressionError) {
          console.warn('Image compression failed, using original:', compressionError);
          // Continue with original image if compression fails
        }
      }
      
      // Clean base64 string (remove data URL prefix) for backend
      const cleanImage = cleanBase64(imageToSend);

      // Submit job
      const response = await authenticatedFetch(`${API_BASE_URL}/v1/ai/analyze`, {
        method: 'POST',
        body: JSON.stringify({ image: cleanImage }),
        signal: abortControllerRef.current?.signal,
      });

      if (!response.ok) {
        // Handle 404 specifically
        if (response.status === 404) {
          const errorMessage = 'The analysis endpoint was not found. Please check that the backend service is running and the API URL is correct.';
          console.error('Analysis job submission failed:', {
            status: response.status,
            statusText: response.statusText,
            error: errorMessage,
            url: `${API_BASE_URL}/v1/ai/analyze`,
            suggestion: 'Verify VITE_API_URL environment variable is set correctly',
          });
          throw new Error(errorMessage);
        }

        // Handle 401 Unauthorized - might need to sign in again
        if (response.status === 401) {
          const errorMessage = 'Authentication failed. Please sign in again.';
          console.error('Analysis job submission failed: Authentication required', {
            status: response.status,
            statusText: response.statusText,
          });
          throw new Error(errorMessage);
        }

        // Try to extract detailed error message from response body using safe parsing
        let errorMessage = `Failed to submit job: ${response.statusText}`;
        let errorCode: string | undefined;
        
        const parseResult = await safeJsonParse<{ error?: string; code?: string; message?: string; requestId?: string; details?: any }>(response);
        
        if (parseResult.success && parseResult.data) {
          const errorData = parseResult.data;
          if (errorData.error) {
            errorMessage = errorData.error;
          }
          if (errorData.code) {
            errorCode = errorData.code;
          }
          if (errorData.message) {
            errorMessage = errorData.message;
          }
          
          // Log full error details for debugging
          logApiCall('POST', `${API_BASE_URL}/v1/ai/analyze`, {
            status: response.status,
            error: new Error(errorMessage),
            responseBody: errorData,
          });
        } else {
          // Use the error message from safe parsing
          errorMessage = parseResult.error || errorMessage;
          logApiCall('POST', `${API_BASE_URL}/v1/ai/analyze`, {
            status: response.status,
            error: new Error(errorMessage),
          });
        }
        
        const fullError = errorCode 
          ? `${errorMessage} (${errorCode})`
          : errorMessage;
        
        throw new Error(fullError);
      }

      // Parse response safely
      const parseResult = await safeJsonParse<{ jobId: string; estimatedWait?: number; queuePosition?: number }>(response);
      
      if (!parseResult.success || !parseResult.data) {
        throw new Error(parseResult.error || 'Failed to parse server response');
      }
      
      // Validate response structure
      if (!analyzeJobResponseValidator(parseResult.data)) {
        throw new Error('Server returned an invalid response structure. Please try again.');
      }
      
      const { jobId, estimatedWait, queuePosition: initialQueuePosition } = parseResult.data;
      
      // Validate jobId was returned
      if (!jobId) {
        throw new Error('Server did not return a job ID. Please try again.');
      }
      
      setQueuePosition(initialQueuePosition ?? null);

      if (initialQueuePosition && initialQueuePosition > 0) {
        const waitSeconds = estimatedWait ? Math.ceil(estimatedWait / 1000) : 0;
        setLogContent(`Queue position: ${initialQueuePosition}\nEstimated wait: ~${waitSeconds}s\nWaiting...`);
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
      }, abortControllerRef.current?.signal);

      if (result.status === 'completed' && result.result?.analysis) {
        setLogContent(result.result.analysis);
        const extractedPrompt = extractPromptFromResponse(result.result.analysis);
        setPrompt(extractedPrompt);
        setQueuePosition(null);
      } else {
        throw new Error(result.error || 'Analysis failed');
      }
      } finally {
        // Clear in-flight request when done
        inFlightRequestRef.current = null;
      }
    })();

    // Store the promise to prevent duplicate requests
    inFlightRequestRef.current = requestPromise;

    try {
      await requestPromise;
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return; // Cancelled, don't show error
      }
      playError();
      
      // Detect network errors
      const isNetworkErr = isNetworkError(err);
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      
      setError(errorMessage);
      
      // Provide helpful error messages based on error type
      if (isNetworkErr) {
        setLogContent((prev: string) => prev + '\n\n[NETWORK ERROR]: Connection failed. Please check your internet connection and try again.');
      } else if (errorMessage.includes('not found') || errorMessage.includes('Job not found')) {
        setLogContent((prev: string) => prev + '\n\n[ERROR]: Job tracking unavailable. The job may still be processing.');
      } else if (errorMessage.includes('HTML') || errorMessage.includes('error page')) {
        setLogContent((prev: string) => prev + '\n\n[SYSTEM ERROR]: API endpoint unavailable. The backend service may be down.');
      } else if (errorMessage.includes('401') || errorMessage.includes('Authentication')) {
        setLogContent((prev: string) => prev + '\n\n[AUTH ERROR]: Please sign in again.');
      }
      
      console.error('Analysis error:', errorMessage);
      console.error('Full error details:', err);
    } finally {
      setAnalyzing(false);
      setQueuePosition(null);
      inFlightRequestRef.current = null;
    }
  };

  const generateImage = async (
    preview: string,
    customPrompt: string,
    logContent: string,
    t: any,
    variant?: InfographicVariant,
    intensity?: InfographicIntensity
  ) => {
    if (!preview) return;

    // OPTIMIZATION: Prevent duplicate requests - if a request is in flight, wait for it
    if (inFlightRequestRef.current) {
      try {
        await inFlightRequestRef.current;
      } catch {
        // Ignore errors from previous request
      }
      // Check if still loading (user might have cancelled)
      if (!loading) return;
    }

    // Cancel previous request
    abortControllerRef.current?.abort();
    abortControllerRef.current = new AbortController();

    playProcess();
    setLoading(true);
    setError(null);
    setQueuePosition(null);

    // OPTIMIZATION: Track in-flight request to prevent duplicates
    const requestPromise = (async () => {
      try {
      // Compress image if needed before sending to reduce payload size
      let imageToSend = preview;
      if (needsCompression(preview, 500)) {
        try {
          imageToSend = await compressImage(preview, {
            maxWidth: 2048,
            maxHeight: 2048,
            quality: 0.85,
            format: 'jpeg',
            maxSizeKB: 500,
          });
        } catch (compressionError) {
          console.warn('Image compression failed, using original:', compressionError);
          // Continue with original image if compression fails
        }
      }
      
      // Clean base64 string (remove data URL prefix) for backend
      const cleanImage = cleanBase64(imageToSend);

      // Prepare payload - always infographic mode (backend handles it)
      const payload: GenerateJobPayload = {
        image: cleanImage,
        customPrompt,
        logContent,
        variant,
        intensity,
      };

      // Submit job with raw inputs
      const response = await authenticatedFetch(`${API_BASE_URL}/v1/ai/generate`, {
        method: 'POST',
        body: JSON.stringify(payload),
        signal: abortControllerRef.current?.signal,
      });

      if (!response.ok) {
        // Handle 404 specifically
        if (response.status === 404) {
          const errorMessage = 'The generation endpoint was not found. Please check that the backend service is running and the API URL is correct.';
          console.error('Generation job submission failed:', {
            status: response.status,
            statusText: response.statusText,
            error: errorMessage,
            url: `${API_BASE_URL}/v1/ai/generate`,
            suggestion: 'Verify VITE_API_URL environment variable is set correctly',
          });
          throw new Error(errorMessage);
        }

        // Handle 401 Unauthorized - might need to sign in again
        if (response.status === 401) {
          const errorMessage = 'Authentication failed. Please sign in again.';
          console.error('Generation job submission failed: Authentication required', {
            status: response.status,
            statusText: response.statusText,
          });
          throw new Error(errorMessage);
        }

        // Try to extract detailed error message from response body using safe parsing
        let errorMessage = `Failed to submit job: ${response.statusText}`;
        let errorCode: string | undefined;
        
        const parseResult = await safeJsonParse<{ error?: string; code?: string; message?: string; requestId?: string; details?: any }>(response);
        
        if (parseResult.success && parseResult.data) {
          const errorData = parseResult.data;
          if (errorData.error) {
            errorMessage = errorData.error;
          }
          if (errorData.code) {
            errorCode = errorData.code;
          }
          if (errorData.message) {
            errorMessage = errorData.message;
          }
          
          // Log full error details for debugging
          logApiCall('POST', `${API_BASE_URL}/v1/ai/generate`, {
            status: response.status,
            error: new Error(errorMessage),
            responseBody: errorData,
          });
        } else {
          // Use the error message from safe parsing
          errorMessage = parseResult.error || errorMessage;
          logApiCall('POST', `${API_BASE_URL}/v1/ai/generate`, {
            status: response.status,
            error: new Error(errorMessage),
          });
        }
        
        const fullError = errorCode 
          ? `${errorMessage} (${errorCode})`
          : errorMessage;
        
        throw new Error(fullError);
      }

      // Parse response safely
      const parseResult = await safeJsonParse<{ jobId: string; estimatedWait?: number; queuePosition?: number }>(response);
      
      if (!parseResult.success || !parseResult.data) {
        throw new Error(parseResult.error || 'Failed to parse server response');
      }
      
      // Validate response structure
      if (!generateJobResponseValidator(parseResult.data)) {
        throw new Error('Server returned an invalid response structure. Please try again.');
      }
      
      const { jobId, estimatedWait, queuePosition: initialQueuePosition } = parseResult.data;
      setQueuePosition(initialQueuePosition ?? null);

      // Poll for result
      const result = await pollJobStatus(jobId, (status) => {
        if (status.queuePosition !== undefined) {
          setQueuePosition(status.queuePosition);
        }
      }, abortControllerRef.current?.signal);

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
      } finally {
        // Clear in-flight request when done
        inFlightRequestRef.current = null;
      }
    })();

    // Store the promise to prevent duplicate requests
    inFlightRequestRef.current = requestPromise;

    try {
      await requestPromise;
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return; // Cancelled, don't show error
      }
      playError();
      
      // Detect network errors
      const isNetworkErr = isNetworkError(err);
      const errorMessage = err instanceof Error ? err.message : t.unknownError;
      
      setError(errorMessage);
      
      // Log network errors for debugging
      if (isNetworkErr) {
        console.error('Network error during image generation:', errorMessage);
      }
    } finally {
      setLoading(false);
      setQueuePosition(null);
      inFlightRequestRef.current = null;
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

