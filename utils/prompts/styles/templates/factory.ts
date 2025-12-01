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
 * Includes defensive guards to handle initialization errors
 */
function getTemplateRegistry() {
  try {
    return {
      comparison: COMPARISON_TEMPLATES,
      singleCharacter: SINGLE_CHARACTER_TEMPLATES,
      multiPanel: MULTI_PANEL_TEMPLATES,
      interactive: INTERACTIVE_TEMPLATES,
      situational: SITUATIONAL_TEMPLATES,
      special: SPECIAL_TEMPLATES,
    } as const;
  } catch (error) {
    console.error('Error accessing template registry:', error);
    // Return minimal registry with just comparison templates as fallback
    return {
      comparison: COMPARISON_TEMPLATES || {},
    } as const;
  }
}

const TEMPLATE_REGISTRY = getTemplateRegistry();

/**
 * Combined template map for quick lookup
 * Includes defensive guards to handle initialization errors
 */
let ALL_TEMPLATES: Readonly<Record<MemeVariant, string>> | null = null;

function initializeAllTemplates(): Readonly<Record<MemeVariant, string>> {
  if (!ALL_TEMPLATES) {
    try {
      // Validate that all template objects are initialized
      const templates = [
        COMPARISON_TEMPLATES,
        SINGLE_CHARACTER_TEMPLATES,
        MULTI_PANEL_TEMPLATES,
        INTERACTIVE_TEMPLATES,
        SITUATIONAL_TEMPLATES,
        SPECIAL_TEMPLATES,
      ];
      
      // Check for undefined or null templates (indicates initialization error)
      const invalidTemplates = templates.filter(t => !t || typeof t !== 'object');
      if (invalidTemplates.length > 0) {
        console.warn(`Some template modules failed to initialize: ${invalidTemplates.length} invalid`);
      }
      
      ALL_TEMPLATES = {
        ...COMPARISON_TEMPLATES,
        ...SINGLE_CHARACTER_TEMPLATES,
        ...MULTI_PANEL_TEMPLATES,
        ...INTERACTIVE_TEMPLATES,
        ...SITUATIONAL_TEMPLATES,
        ...SPECIAL_TEMPLATES,
      } as Record<MemeVariant, string>;
      
      // Validate that we have at least the classic template
      if (!ALL_TEMPLATES.classic) {
        throw new Error('Classic template is missing - critical initialization error');
      }
    } catch (error) {
      console.error('Error initializing ALL_TEMPLATES:', error);
      // Provide minimal fallback with just classic template
      ALL_TEMPLATES = {
        classic: 'CLASSIC MEME FORMAT:\n• Generic classic meme format',
      } as Record<MemeVariant, string>;
    }
  }
  return ALL_TEMPLATES;
}

// Initialize immediately to catch errors early
initializeAllTemplates();

/**
 * Meme Template Factory
 * Provides centralized access to all meme templates
 */
export class MemeTemplateFactory {
  /**
   * Gets template for a specific meme variant
   * Includes defensive guards for initialization errors
   */
  static getTemplate(variant: MemeVariant): string {
    const templates = initializeAllTemplates();
    const template = templates[variant];
    if (template) {
      return template;
    }
    // Fallback to classic if variant not found
    const classicTemplate = templates.classic;
    if (classicTemplate) {
      return classicTemplate;
    }
    // Last resort fallback
    console.warn(`Template not found for variant "${variant}" and classic template unavailable`);
    return 'CLASSIC MEME FORMAT:\n• Generic classic meme format';
  }

  /**
   * Gets all available meme variants (excluding 'random')
   * Includes defensive guards for initialization errors
   */
  static getAvailableVariants(): readonly MemeVariant[] {
    const templates = initializeAllTemplates();
    return Object.keys(templates).filter(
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
   * Includes defensive guards for initialization errors
   */
  static getTemplatesByStyle(style: keyof typeof TEMPLATE_REGISTRY): Readonly<Partial<Record<MemeVariant, string>>> {
    const registry = getTemplateRegistry();
    const templates = registry[style];
    if (!templates) {
      console.warn(`Template style "${style}" not found in registry`);
      return {};
    }
    return templates;
  }

  /**
   * Gets all templates
   * Includes defensive guards for initialization errors
   */
  static getAllTemplates(): Readonly<Record<MemeVariant, string>> {
    return initializeAllTemplates();
  }

  /**
   * Checks if variant exists in templates
   * Includes defensive guards for initialization errors
   */
  static hasTemplate(variant: MemeVariant): boolean {
    const templates = initializeAllTemplates();
    return variant in templates;
  }

  /**
   * Gets the style category for a variant
   * Includes defensive guards for initialization errors
   */
  static getVariantStyle(variant: MemeVariant): keyof typeof TEMPLATE_REGISTRY | null {
    try {
      const registry = getTemplateRegistry();
      for (const [style, templates] of Object.entries(registry)) {
        if (templates && variant in templates) {
          return style as keyof typeof TEMPLATE_REGISTRY;
        }
      }
    } catch (error) {
      console.warn(`Error getting variant style for "${variant}":`, error);
    }
    return null;
  }
}

