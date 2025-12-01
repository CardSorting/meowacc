/**
 * Meme Variant Resolver
 * Handles variant resolution, random selection, and variant logic
 */

import { MemeVariant } from '../types';
import { MemeTemplateFactory } from '../styles/templates/factory';

/**
 * Resolves meme variant to a specific format
 * Handles random selection and undefined variants
 */
export class MemeVariantResolver {
  /**
   * Resolves a meme variant to a specific format
   * If variant is 'random' or undefined, returns a random variant
   */
  static resolve(variant?: MemeVariant): MemeVariant {
    if (!variant || variant === MemeVariant.RANDOM) {
      return MemeTemplateFactory.getRandomVariant();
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
   */
  static resolveWithMetadata(variant?: MemeVariant): {
    resolved: MemeVariant;
    wasRandom: boolean;
    original: MemeVariant | undefined;
  } {
    const wasRandom = this.isRandom(variant);
    const resolved = this.resolve(variant);
    
    return {
      resolved,
      wasRandom,
      original: variant,
    };
  }
}

