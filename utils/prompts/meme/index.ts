/**
 * Meme Module
 * Centralized exports for meme-related functionality
 * 
 * Module structure:
 * - Core utilities: weightedSelection, varietyWeights, baseVariantSelector
 * - Specialized selectors: randomVariantSelector, contentAwareSelector
 * - Resolvers and helpers: variantResolver, variantRegistry, textGuidance, promptSections
 * - State management: varietyManager
 */

// Core utilities (foundation layer)
export * from './weightedSelection';
export * from './varietyWeights';
export * from './baseVariantSelector';

// Specialized selectors (explicit exports to avoid conflicts)
export { selectRandomVariantWithVariety } from './randomVariantSelector';
export * from './contentAwareSelector';

// Resolvers and helpers
export * from './variantResolver';
export * from './variantRegistry';
export * from './textGuidance';
export * from './promptSections';

// State management
export * from './varietyManager';

