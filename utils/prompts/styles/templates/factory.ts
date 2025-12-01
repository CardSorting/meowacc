/**
 * Meme Template Factory
 * Centralized factory for managing all meme templates by style
 */

import type { MemeVariant } from '../../types';
import { COMPARISON_TEMPLATES } from './comparison';
import { SINGLE_CHARACTER_TEMPLATES } from './singleCharacter';
import { MULTI_PANEL_TEMPLATES } from './multiPanel';
import { INTERACTIVE_TEMPLATES } from './interactive';
import { SITUATIONAL_TEMPLATES } from './situational';
import { SPECIAL_TEMPLATES } from './special';

/**
 * Template registry organized by style
 */
const TEMPLATE_REGISTRY = {
  comparison: COMPARISON_TEMPLATES,
  singleCharacter: SINGLE_CHARACTER_TEMPLATES,
  multiPanel: MULTI_PANEL_TEMPLATES,
  interactive: INTERACTIVE_TEMPLATES,
  situational: SITUATIONAL_TEMPLATES,
  special: SPECIAL_TEMPLATES,
} as const;

/**
 * Combined template map for quick lookup
 */
const ALL_TEMPLATES: Readonly<Record<MemeVariant, string>> = {
  ...COMPARISON_TEMPLATES,
  ...SINGLE_CHARACTER_TEMPLATES,
  ...MULTI_PANEL_TEMPLATES,
  ...INTERACTIVE_TEMPLATES,
  ...SITUATIONAL_TEMPLATES,
  ...SPECIAL_TEMPLATES,
} as Record<MemeVariant, string>;

/**
 * Meme Template Factory
 * Provides centralized access to all meme templates
 */
export class MemeTemplateFactory {
  /**
   * Gets template for a specific meme variant
   */
  static getTemplate(variant: MemeVariant): string {
    return ALL_TEMPLATES[variant] || ALL_TEMPLATES.classic;
  }

  /**
   * Gets all available meme variants (excluding 'random')
   */
  static getAvailableVariants(): readonly MemeVariant[] {
    return Object.keys(ALL_TEMPLATES).filter(
      v => v !== 'random'
    ) as MemeVariant[];
  }

  /**
   * Gets random meme variant
   * Excludes 'random' and 'classic' from random selection
   */
  static getRandomVariant(): MemeVariant {
    const variants = this.getAvailableVariants().filter(
      v => v !== 'random' && v !== 'classic'
    );
    const randomIndex = Math.floor(Math.random() * variants.length);
    return variants[randomIndex]!;
  }

  /**
   * Gets random meme variant including all options
   */
  static getRandomVariantIncludingClassic(): MemeVariant {
    const variants = this.getAvailableVariants();
    const randomIndex = Math.floor(Math.random() * variants.length);
    return variants[randomIndex]!;
  }

  /**
   * Gets templates by style category
   */
  static getTemplatesByStyle(style: keyof typeof TEMPLATE_REGISTRY): Readonly<Partial<Record<MemeVariant, string>>> {
    return TEMPLATE_REGISTRY[style];
  }

  /**
   * Gets all templates
   */
  static getAllTemplates(): Readonly<Record<MemeVariant, string>> {
    return ALL_TEMPLATES;
  }

  /**
   * Checks if variant exists in templates
   */
  static hasTemplate(variant: MemeVariant): boolean {
    return variant in ALL_TEMPLATES;
  }

  /**
   * Gets the style category for a variant
   */
  static getVariantStyle(variant: MemeVariant): keyof typeof TEMPLATE_REGISTRY | null {
    for (const [style, templates] of Object.entries(TEMPLATE_REGISTRY)) {
      if (variant in templates) {
        return style as keyof typeof TEMPLATE_REGISTRY;
      }
    }
    return null;
  }
}

