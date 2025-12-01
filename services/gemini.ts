import { GoogleGenAI } from "@google/genai";
import { detectSocialMediaFromPrompt } from "../utils/socialMediaDetector";
import { enhanceSocialMediaPrompt, enhanceRegularImagePrompt } from "../utils/promptEnhancer";
import { ANALYSIS_PROMPT } from "../utils/promptBuilder";

// Initialize the client
const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY || '';
if (!apiKey) {
  console.warn('Warning: GEMINI_API_KEY not found in environment variables');
}
const ai = new GoogleGenAI({ apiKey });

// Models as per requirements
const IMAGE_MODEL = 'gemini-2.5-flash-image'; // Nano Banana
const ANALYSIS_MODEL = 'gemini-3-pro-preview'; // Gemini 3 Pro for Thinking

/**
 * Cleans base64 image string by removing metadata header
 */
const cleanBase64Image = (imageBase64: string): string => {
  return imageBase64.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');
};

/**
 * Transforms an image based on a text prompt using Gemini 2.5 Flash Image.
 * @param imageBase64 The base64 string of the source image.
 * @param prompt The text instruction for the transformation.
 * @returns The base64 string of the generated image.
 */
export const transformImage = async (imageBase64: string, prompt: string): Promise<string> => {
  try {
    const cleanBase64 = cleanBase64Image(imageBase64);

    // IMPORTANT: The prompt is already fully enhanced by enhancePrompt() with mode-specific instructions
    // Do NOT re-enhance here as it would override mode-specific prompts (infographic, manga-panel, meme)
    // The prompt already contains all necessary instructions based on the selected mode
    
    // Log prompt for debugging (first 200 chars to see mode indicators)
    const promptPreview = prompt.substring(0, 200);
    console.log('[transformImage] Using prompt (preview):', promptPreview);
    
    // Validate that prompt contains mode indicators (for debugging)
    const hasModeIndicator = 
      prompt.includes('INFOGRAPHIC TRANSFORMATION') ||
      prompt.includes('MANGA PANEL TRANSFORMATION') ||
      prompt.includes('MEME MODE TRANSFORMATION') ||
      prompt.includes('MEME TRANSFORMATION') ||
      prompt.includes('TRANSFORM THIS IMAGE');
    
    if (!hasModeIndicator) {
      console.warn('[transformImage] Warning: Prompt may be missing mode-specific indicators');
    }

    // Use the prompt as-is - it's already fully enhanced with mode-specific instructions
    const finalPrompt = prompt;

    // Gemini 2.5 Flash Image works best when asked to generate/edit specifically
    const response = await ai.models.generateContent({
      model: IMAGE_MODEL,
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType: 'image/jpeg', 
            },
          },
          {
            text: finalPrompt,
          },
        ],
      },
      // Note: thinkingConfig is not supported/needed for Flash Image, it's fast!
    });

    // Iterate through parts to find the image
    const parts = response.candidates?.[0]?.content?.parts;
    if (!parts) {
      throw new Error("No content generated");
    }

    for (const part of parts) {
      if (part.inlineData && 'data' in part.inlineData && part.inlineData.data) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    
    // If no image found but text exists, throw specific error
    const textPart = parts.find((p): p is typeof p & { text: string } => typeof p.text === 'string' && p.text.length > 0);
    if (textPart) {
        throw new Error(`Model returned text instead of image. Try a more specific visual description.`);
    }

    throw new Error("No valid image data found in response");
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

/**
 * Analyzes an image using streaming to provide a real-time "thinking" log.
 * @param imageBase64 The base64 string of the source image.
 * @param onChunk Callback function to handle incoming text chunks.
 * @returns The final full text response.
 */
export const analyzeImageStream = async (
  imageBase64: string, 
  onChunk: (text: string) => void
): Promise<string> => {
  try {
    const cleanBase64 = cleanBase64Image(imageBase64);

    const responseStream = await ai.models.generateContentStream({
      model: ANALYSIS_MODEL,
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType: 'image/jpeg',
            },
          },
          {
            text: ANALYSIS_PROMPT,
          },
        ],
      },
      config: {
        // High thinking budget for complex visual analysis as requested
        thinkingConfig: { thinkingBudget: 32768 },
      }
    });

    let fullText = "";
    for await (const chunk of responseStream) {
      const text = chunk.text;
      if (typeof text === 'string' && text.length > 0) {
        fullText += text;
        onChunk(text);
      }
    }

    return fullText;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
}

// Deprecated single-shot function, keeping for backward compatibility if needed, 
// though we primarily use stream now.
export const analyzeImageForMeme = async (imageBase64: string): Promise<string> => {
  return "Deprecated: Use stream function";
}