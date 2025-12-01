/**
 * Single Character Meme Templates
 * Memes featuring a single character with text
 * 
 * This file now uses a factory pattern with better separation of concerns.
 * Templates are organized by category in the singleCharacter/ directory:
 * - classicMemes.ts: Original golden era memes
 * - pepeVariants.ts: All Pepe the Frog variants
 * - modernMemes.ts: Modern era memes (wojak, dat boi, harambe, etc.)
 * - rageComics.ts: Rage comic style memes
 * - animalMemes.ts: Animal-based memes
 * - characterMemes.ts: Character-based memes (pop culture, celebrities)
 * 
 * The factory pattern provides:
 * - Better organization and maintainability
 * - Separation of concerns by category
 * - Easier testing and extension
 * - Type-safe template building
 */

import type { MemeVariant } from '../../types';
import { SINGLE_CHARACTER_TEMPLATES as FACTORY_TEMPLATES } from './singleCharacter';

/**
 * Single Character Templates
 * Re-exported from factory for backward compatibility
 */
export const SINGLE_CHARACTER_TEMPLATES: Readonly<Partial<Record<MemeVariant, string>>> = FACTORY_TEMPLATES;
