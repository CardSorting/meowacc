/**
 * Meme Variant Resolver
 * Handles variant resolution, random selection, and variant logic
 * Enhanced with content-aware selection for automation
 */

import { MemeVariant } from '../types';
import { MemeTemplateFactory } from '../styles/templates/factory';
import { selectSmartRandomVariant, selectPureRandomVariant } from './contentAwareSelector';

/**
 * Resolves meme variant to a specific format
 * Handles random selection and undefined variants
 * Enhanced with content-aware selection for better automation
 */
export class MemeVariantResolver {
  /**
   * Resolves a meme variant to a specific format
   * If variant is 'random' or undefined, returns a random variant
   * 
   * @param variant - The variant to resolve (or undefined/random for random selection)
   * @param logContent - Optional log content for content-aware selection
   * @param customPrompt - Optional custom prompt for content-aware selection
   * @param useContentAware - Whether to use content-aware selection (default: true for automation)
   */
  static resolve(
    variant?: MemeVariant,
    logContent?: string,
    customPrompt?: string,
    useContentAware: boolean = true
  ): MemeVariant {
    if (!variant || variant === MemeVariant.RANDOM) {
      // Use smart random selection for automation
      return selectSmartRandomVariant(logContent, customPrompt, useContentAware);
    }
    return variant;
  }

  /**
   * Checks if variant should use template-specific instructions
   */
  static shouldUseTemplate(variant: MemeVariant): boolean {
    return variant !== MemeVariant.CLASSIC && variant !== MemeVariant.RANDOM;
  }

  /**
   * Checks if variant is the random variant
   */
  static isRandom(variant?: MemeVariant): boolean {
    return variant === MemeVariant.RANDOM || !variant;
  }

  /**
   * Gets resolved variant and whether it was randomly selected
   * Enhanced with content-aware selection
   * 
   * @param variant - The variant to resolve
   * @param logContent - Optional log content for content-aware selection
   * @param customPrompt - Optional custom prompt for content-aware selection
   * @param useContentAware - Whether to use content-aware selection (default: true)
   */
  static resolveWithMetadata(
    variant?: MemeVariant,
    logContent?: string,
    customPrompt?: string,
    useContentAware: boolean = true
  ): {
    resolved: MemeVariant;
    wasRandom: boolean;
    original: MemeVariant | undefined;
    wasContentAware: boolean;
  } {
    const wasRandom = this.isRandom(variant);
    const resolved = this.resolve(variant, logContent, customPrompt, useContentAware);
    const wasContentAware = wasRandom && useContentAware && (!!logContent || !!customPrompt);
    
    return {
      resolved,
      wasRandom,
      original: variant,
      wasContentAware,
    };
  }

  /**
   * Gets a pure random variant (no content analysis)
   * Useful for complete random automation when content analysis is not desired
   */
  static getPureRandom(): MemeVariant {
    return selectPureRandomVariant();
  }
}

