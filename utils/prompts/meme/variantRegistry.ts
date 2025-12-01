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
  'rage-comic': 'Rage Comic',
  'okay-guy': 'Okay Guy',
  'challenge-accepted': 'Challenge Accepted',
  'not-sure-if': 'Not Sure If',
  'fry-squinting': 'Fry Squinting',
  'one-does-not-simply': 'One Does Not Simply',
  '10-guy': '10 Guy',
  'scumbag-stacy': 'Scumbag Stacy',
  'good-girl-gina': 'Good Girl Gina',
  'successful-black-man': 'Successful Black Man',
  'first-day-on-internet': 'First Day On Internet',
  'muscle-rage': 'Muscle Rage',
  derp: 'Derp',
  derpina: 'Derpina',
  fuuuu: 'FUUUU',
  'yao-ming': 'Yao Ming',
  'chuck-norris': 'Chuck Norris',
  'epic-win': 'Epic Win',
  'epic-fail': 'Epic Fail',
  'like-a-boss': 'Like A Boss',
  'cool-story-bro': 'Cool Story Bro',
  'deal-with-it': 'Deal With It',
  'not-bad': 'Not Bad',
  'i-know-that-feel-bro': 'I Know That Feel Bro',
  'sad-keanu': 'Sad Keanu',
  'courage-wolf': 'Courage Wolf',
  'advice-dog': 'Advice Dog',
  'business-cat': 'Business Cat',
  'lol-cats': 'LOL Cats',
  'nyan-cat': 'Nyan Cat',
  doge: 'Doge',
  'grumpy-cat': 'Grumpy Cat',
  'successful-african': 'Successful African',
  'unhelpful-high-school-teacher': 'Unhelpful High School Teacher',
  'overly-manly-man': 'Overly Manly Man',
  'socially-awesome-penguin': 'Socially Awesome Penguin',
  'awkward-moment-seal': 'Awkward Moment Seal',
  'bad-joke-eel': 'Bad Joke Eel',
  'brace-yourselves': 'Brace Yourselves',
  'matrix-morpheus': 'Matrix Morpheus',
  'picard-facepalm': 'Picard Facepalm',
  'sparta-leonidas': 'Sparta Leonidas',
  'disappointed-black-guy': 'Disappointed Black Guy',
  'excited-minions': 'Excited Minions',
  'mocking-spongebob': 'Mocking Spongebob',
  'drake-no': 'Drake No',
  'drake-yes': 'Drake Yes',
  'is-this-a-pigeon': 'Is This A Pigeon',
  'surprised-pikachu': 'Surprised Pikachu',
  'distracted-boyfriend-girl': 'Distracted Boyfriend Girl',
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
  COMPARISON: ['drake', 'distracted-boyfriend', 'drake-hotline', 'evil-kermit', 'social-awkward-awesome', 'distracted-boyfriend-girl'] as const,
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
    'okay-guy',
    'challenge-accepted',
    'not-sure-if',
    'fry-squinting',
    'one-does-not-simply',
    '10-guy',
    'scumbag-stacy',
    'good-girl-gina',
    'successful-black-man',
    'first-day-on-internet',
    'muscle-rage',
    'derp',
    'derpina',
    'fuuuu',
    'yao-ming',
    'chuck-norris',
    'epic-win',
    'epic-fail',
    'like-a-boss',
    'cool-story-bro',
    'deal-with-it',
    'not-bad',
    'i-know-that-feel-bro',
    'sad-keanu',
    'courage-wolf',
    'advice-dog',
    'business-cat',
    'lol-cats',
    'nyan-cat',
    'doge',
    'grumpy-cat',
    'successful-african',
    'unhelpful-high-school-teacher',
    'overly-manly-man',
    'socially-awesome-penguin',
    'awkward-moment-seal',
    'bad-joke-eel',
    'brace-yourselves',
    'matrix-morpheus',
    'picard-facepalm',
    'sparta-leonidas',
    'disappointed-black-guy',
    'excited-minions',
    'drake-no',
    'drake-yes',
    'is-this-a-pigeon',
    'surprised-pikachu',
  ] as const,
  MULTI_PANEL: ['expanding-brain', 'mocking-spongebob'] as const,
  INTERACTIVE: ['two-buttons', 'change-my-mind', 'y-u-no'] as const,
  SITUATIONAL: ['this-is-fine'] as const,
} as const;

/**
 * Gets category for a meme variant
 */
export function getMemeVariantCategory(variant: MemeVariant): string {
  for (const [category, variants] of Object.entries(MEME_VARIANT_CATEGORIES)) {
    if ((variants as readonly MemeVariant[]).includes(variant)) {
      return category;
    }
  }
  return 'UNCATEGORIZED';
}

/**
 * Gets all meme variants (excluding 'random')
 */
export function getAllMemeVariants(): readonly MemeVariant[] {
  return Object.keys(MEME_VARIANT_DISPLAY_NAMES).filter(
    v => v !== 'random'
  ) as MemeVariant[];
}

