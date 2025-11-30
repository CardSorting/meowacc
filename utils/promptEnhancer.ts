/**
 * Prompt Enhancement Utility
 * Enhances prompts based on context and image type
 */

import { detectSocialMediaFromPrompt, detectSocialMediaFromLog } from './socialMediaDetector';
import {
  SOCIAL_MEDIA_PRESERVATION_PROMPT,
  REGULAR_IMAGE_ENHANCEMENT_PROMPT,
  SOCIAL_MEDIA_DEFAULT_PROMPT,
  REGULAR_IMAGE_DEFAULT_PROMPT,
  SOCIAL_MEDIA_ENHANCEMENT_NOTE,
  REGULAR_IMAGE_ENHANCEMENT_NOTE,
} from './promptTemplates';

export interface PromptEnhancementOptions {
  customPrompt?: string;
  logContent?: string;
  isSocialMediaPost?: boolean;
}

/**
 * Enhances a prompt for social media post transformation
 */
export const enhanceSocialMediaPrompt = (basePrompt: string): string => {
  return `${basePrompt}

${SOCIAL_MEDIA_PRESERVATION_PROMPT}`;
};

/**
 * Enhances a prompt for regular image transformation
 */
export const enhanceRegularImagePrompt = (basePrompt: string): string => {
  return `${basePrompt}

${REGULAR_IMAGE_ENHANCEMENT_PROMPT}`;
};

/**
 * Gets the appropriate default prompt based on image type
 */
export const getDefaultPrompt = (isSocialMediaPost: boolean): string => {
  return isSocialMediaPost 
    ? SOCIAL_MEDIA_DEFAULT_PROMPT 
    : REGULAR_IMAGE_DEFAULT_PROMPT;
};

/**
 * Enhances a custom prompt with appropriate context
 */
export const enhanceCustomPrompt = (
  customPrompt: string,
  isSocialMediaPost: boolean
): string => {
  const promptLower = customPrompt.toLowerCase();
  
  const hasPreservation = promptLower.includes('preserve') || 
                         promptLower.includes('maintain') ||
                         promptLower.includes('keep');
  const hasTransformation = promptLower.includes('transform') ||
                           promptLower.includes('convert') ||
                           promptLower.includes('change');
  
  if (isSocialMediaPost && !hasPreservation) {
    return `${customPrompt}${SOCIAL_MEDIA_ENHANCEMENT_NOTE}`;
  }
  
  if (!isSocialMediaPost && !hasTransformation) {
    return `${customPrompt}${REGULAR_IMAGE_ENHANCEMENT_NOTE}`;
  }
  
  return customPrompt;
};

/**
 * Main function to enhance prompts based on context
 */
export const enhancePrompt = (options: PromptEnhancementOptions): string => {
  const { customPrompt, logContent, isSocialMediaPost: explicitIsSocialMedia } = options;
  
  // Determine if this is a social media post
  let isSocialMediaPost = explicitIsSocialMedia;
  
  if (isSocialMediaPost === undefined) {
    if (logContent) {
      const detection = detectSocialMediaFromLog(logContent);
      isSocialMediaPost = detection.isSocialMedia;
    } else if (customPrompt) {
      isSocialMediaPost = detectSocialMediaFromPrompt(customPrompt);
    } else {
      isSocialMediaPost = false;
    }
  }
  
  // If no custom prompt, use default
  if (!customPrompt || customPrompt.trim().length === 0) {
    return getDefaultPrompt(isSocialMediaPost);
  }
  
  // Enhance custom prompt
  return enhanceCustomPrompt(customPrompt.trim(), isSocialMediaPost);
};

