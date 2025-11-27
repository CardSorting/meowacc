import { GoogleGenAI } from "@google/genai";

// Initialize the client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Models as per requirements
const IMAGE_MODEL = 'gemini-2.5-flash-image'; // Nano Banana
const ANALYSIS_MODEL = 'gemini-3-pro-preview'; // Gemini 3 Pro for Thinking

/**
 * Transforms an image based on a text prompt using Gemini 2.5 Flash Image.
 * @param imageBase64 The base64 string of the source image.
 * @param prompt The text instruction for the transformation.
 * @returns The base64 string of the generated image.
 */
export const transformImage = async (imageBase64: string, prompt: string): Promise<string> => {
  try {
    // Clean base64 string if it contains metadata header
    const cleanBase64 = imageBase64.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');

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
            text: prompt,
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
      if (part.inlineData && part.inlineData.data) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    
    // If no image found but text exists, throw specific error
    const textPart = parts.find(p => p.text);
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
    const cleanBase64 = imageBase64.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');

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
            text: `Analyze this image deeply to create a specific meme generation prompt. 
            
            You must verbalize your thinking process in a structured log format before providing the final prompt.
            
            Format your response exactly like this:
            
            ### [Phase Name]
            [Detailed technical and aesthetic analysis of the image content, emotion, and style]
            
            ### [Phase Name]
            [More thoughts on how to transform it...]
            
            ---FINAL_PROMPT---
            [The final, concise image generation prompt to turn this into an Anime Cat Girl or Y2K Aesthetic meme]
            
            Make your internal monologue sound like a futuristic AI system (e.g., "Scanning subject...", "Calculating kawaii coefficients...", "Aligning with Y2K directives").`,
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
      if (text) {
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