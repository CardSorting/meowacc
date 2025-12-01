/**
 * Modern Type Definitions
 * Type-safe definitions for prompt system
 */

import type { InfographicVariant } from '../../components/ModeSelector';

/**
 * Style variant type
 */
export type StyleVariant = InfographicVariant | 'meme';

/**
 * Sparkle intensity levels
 */
export const SparkleIntensity = {
  STANDARD: 'standard',
  MAXIMUM: 'maximum',
} as const;

export type SparkleIntensity = typeof SparkleIntensity[keyof typeof SparkleIntensity];

/**
 * Color palette configuration
 */
export interface ColorPalette {
  readonly primary: readonly string[];
  readonly effects: readonly string[];
}

/**
 * Base style configuration interface
 */
export interface BaseStyleConfig {
  readonly name: string;
  readonly displayName: string;
  readonly transformation: string;
  readonly sparkleIntensity: SparkleIntensity;
  readonly colorPalette: ColorPalette;
}

/**
 * Standard style configuration (with aesthetic)
 */
export interface StandardStyleConfig extends BaseStyleConfig {
  readonly aesthetic: string;
  readonly chibiTransformation: string;
}

/**
 * Meme style configuration (with artstyle)
 */
export interface MemeStyleConfig extends BaseStyleConfig {
  readonly artstyle: string;
  readonly font: string;
  readonly aspectRatio: readonly string[];
  readonly specialFeatures: readonly string[];
}

/**
 * Union type for all style configurations
 */
export type StyleConfig = StandardStyleConfig | MemeStyleConfig;

/**
 * Type guard to check if style config has aesthetic
 */
export function hasAesthetic(config: StyleConfig): config is StandardStyleConfig {
  return 'aesthetic' in config;
}

/**
 * Type guard to check if style config is meme
 */
export function isMemeStyle(config: StyleConfig): config is MemeStyleConfig {
  return 'artstyle' in config;
}

/**
 * Prompt builder interface
 */
export interface IPromptBuilder {
  build(): string;
}

/**
 * Builder factory function type
 */
export type BuilderFactory<T extends IPromptBuilder = IPromptBuilder> = (...args: any[]) => T;

/**
 * Prompt creation options
 */
export interface PromptOptions {
  readonly mode: 'standard' | 'infographic' | 'manga-panel' | 'meme';
  readonly variant?: InfographicVariant;
  readonly isPreservation?: boolean;
}

