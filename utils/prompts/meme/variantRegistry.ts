/**
 * Meme Variant Registry
 * Centralized registry for meme variant metadata and display information
 */

import { MemeVariant } from '../types';

/**
 * Meme variant display names
 */
export const MEME_VARIANT_DISPLAY_NAMES: Readonly<Record<MemeVariant, string>> = {
  drake: 'Drake Pointing',
  'distracted-boyfriend': 'Distracted Boyfriend',
  'success-kid': 'Success Kid',
  'bad-luck-brian': 'Bad Luck Brian',
  'two-buttons': 'Two Buttons',
  'change-my-mind': 'Change My Mind',
  'this-is-fine': 'This Is Fine',
  'expanding-brain': 'Expanding Brain',
  'drake-hotline': 'Drake Hotline Bling',
  wonka: 'Wonka',
  'ancient-aliens': 'Ancient Aliens',
  classic: 'Classic',
  'first-world-problems': 'First World Problems',
  'socially-awkward-penguin': 'Socially Awkward Penguin',
  'good-guy-greg': 'Good Guy Greg',
  'scumbag-steve': 'Scumbag Steve',
  'overly-attached-girlfriend': 'Overly Attached Girlfriend',
  'y-u-no': 'Y U NO',
  philosoraptor: 'Philosoraptor',
  'forever-alone': 'Forever Alone',
  trollface: 'Trollface',
  'me-gusta': 'Me Gusta',
  'poker-face': 'Poker Face',
  'cereal-guy': 'Cereal Guy',
  'hide-the-pain-harold': 'Hide The Pain Harold',
  ermahgerd: 'Ermahgerd',
  'confession-bear': 'Confession Bear',
  'actual-advice-mallard': 'Actual Advice Mallard',
  'paranoid-parrot': 'Paranoid Parrot',
  'insanity-wolf': 'Insanity Wolf',
  'scumbag-brain': 'Scumbag Brain',
  'social-awkward-awesome': 'Social Awkward Awesome',
  'friendzone-frog': 'Friendzone Frog',
  'college-freshman': 'College Freshman',
  'lady-crying': 'Lady Crying',
  'disaster-girl': 'Disaster Girl',
  'evil-kermit': 'Evil Kermit',
  random: 'Random',
} as const;

/**
 * Gets display name for a meme variant
 */
export function getMemeVariantDisplayName(variant: MemeVariant): string {
  return MEME_VARIANT_DISPLAY_NAMES[variant] || 'Classic';
}

/**
 * Meme variant categories for organization
 */
export const MEME_VARIANT_CATEGORIES = {
  COMPARISON: ['drake', 'distracted-boyfriend', 'drake-hotline', 'evil-kermit', 'social-awkward-awesome'] as const,
  SINGLE_CHARACTER: [
    'success-kid',
    'bad-luck-brian',
    'wonka',
    'ancient-aliens',
    'first-world-problems',
    'socially-awkward-penguin',
    'good-guy-greg',
    'scumbag-steve',
    'overly-attached-girlfriend',
    'philosoraptor',
    'forever-alone',
    'trollface',
    'me-gusta',
    'poker-face',
    'cereal-guy',
    'hide-the-pain-harold',
    'ermahgerd',
    'confession-bear',
    'actual-advice-mallard',
    'paranoid-parrot',
    'insanity-wolf',
    'scumbag-brain',
    'friendzone-frog',
    'college-freshman',
    'lady-crying',
    'disaster-girl',
  ] as const,
  MULTI_PANEL: ['expanding-brain'] as const,
  INTERACTIVE: ['two-buttons', 'change-my-mind', 'y-u-no'] as const,
  SITUATIONAL: ['this-is-fine'] as const,
} as const;

/**
 * Gets category for a meme variant
 */
export function getMemeVariantCategory(variant: MemeVariant): string {
  for (const [category, variants] of Object.entries(MEME_VARIANT_CATEGORIES)) {
    if (variants.includes(variant as any)) {
      return category;
    }
  }
  return 'UNCATEGORIZED';
}

