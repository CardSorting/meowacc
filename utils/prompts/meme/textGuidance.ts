/**
 * Meme Text Guidance
 * Text placement and content guidance for different meme variants
 */

import { MemeVariant } from '../types';

/**
 * Text guidance for each meme variant
 */
export const MEME_TEXT_GUIDANCE: Readonly<Partial<Record<MemeVariant, string>>> = {
  drake: '  - Top text: First option (usually negative/rejected)\n  - Bottom text: Second option (usually positive/preferred)',
  'distracted-boyfriend': '  - Text: Describe the situation or comparison\n  - Usually one main text describing the distraction',
  'success-kid': '  - Top text: Setup or situation\n  - Bottom text: Success or achievement',
  'bad-luck-brian': '  - Top text: Setup (seems positive)\n  - Bottom text: Unfortunate outcome or twist',
  'two-buttons': '  - Button labels: Two options or choices\n  - Text: Describe the dilemma',
  'change-my-mind': '  - Sign text: Controversial or opinionated statement\n  - Text: "Change my mind" or similar challenge',
  'this-is-fine': '  - Text: "This is fine" or similar acceptance phrase\n  - Usually one main text',
  'expanding-brain': '  - Text: Four levels of increasing sophistication\n  - Each panel has its own text',
  'drake-hotline': '  - Top text: Rejected option\n  - Bottom text: Accepted option',
  wonka: '  - Text: Sarcastic or condescending statement\n  - Usually one main text below character',
  'ancient-aliens': '  - Text: "Ancient Aliens" or similar statement\n  - Usually one main text below character',
  'first-world-problems': '  - Top text: "First World Problems:" or setup\n  - Bottom text: Minor inconvenience or trivial problem',
  'socially-awkward-penguin': '  - Top text: Social situation or context\n  - Bottom text: Awkward response or action',
  'good-guy-greg': '  - Top text: Situation or context\n  - Bottom text: Unexpectedly helpful or kind action',
  'scumbag-steve': '  - Top text: Situation or context\n  - Bottom text: Selfish or inconsiderate action',
  'overly-attached-girlfriend': '  - Top text: Normal situation or statement\n  - Bottom text: Overly attached response or reaction',
  'y-u-no': '  - Text: "Y U NO" followed by action or statement\n  - Integrated with character',
  philosoraptor: '  - Top text: Philosophical question or setup\n  - Bottom text: Deep thought or realization',
  'forever-alone': '  - Text: "Forever Alone" or similar lonely statement\n  - Usually one main text below character',
  trollface: '  - Text: Trolling statement or action\n  - Usually one main text below character',
  'me-gusta': '  - Text: "Me gusta" or weird satisfaction statement\n  - Usually one main text below character',
  'poker-face': '  - Top text: Situation or context\n  - Bottom text: Statement that should have emotion but doesn\'t',
  'cereal-guy': '  - Top text: Situation or statement\n  - Bottom text: Judgmental response or reaction',
  'hide-the-pain-harold': '  - Top text: Situation or context\n  - Bottom text: Statement that requires hiding pain',
  ermahgerd: '  - Text: "ERMAHGERD" followed by excited statement in phonetic spelling\n  - Usually one main text below character',
  'confession-bear': '  - Top text: "Confession Bear:" or setup\n  - Bottom text: Confession or admission',
  'actual-advice-mallard': '  - Top text: "Actual Advice Mallard:" or setup\n  - Bottom text: Actual helpful advice',
  'paranoid-parrot': '  - Top text: Situation or context\n  - Bottom text: Paranoid thought or worry',
  'insanity-wolf': '  - Top text: Situation or context\n  - Bottom text: Insane or extreme response/action',
  'scumbag-brain': '  - Top text: Situation or context\n  - Bottom text: Scumbag thought or action',
  'social-awkward-awesome': '  - Top text: Describes awkwardness\n  - Bottom text: Describes awesomeness',
  'friendzone-frog': '  - Top text: Situation or context\n  - Bottom text: Friendzone statement or rejection',
  'college-freshman': '  - Top text: Situation or context\n  - Bottom text: Naive or inexperienced response',
  'lady-crying': '  - Top text: Situation or context\n  - Bottom text: Emotional response or statement',
  'disaster-girl': '  - Text: Statement about causing or enjoying disaster\n  - Usually one main text below character',
  'evil-kermit': '  - Top text: Good advice\n  - Bottom text: Evil temptation',
} as const;

/**
 * Gets text guidance for a meme variant
 */
export function getMemeTextGuidance(variant: MemeVariant): string {
  return MEME_TEXT_GUIDANCE[variant] || '';
}

/**
 * Checks if variant has specific text guidance
 */
export function hasTextGuidance(variant: MemeVariant): boolean {
  return variant in MEME_TEXT_GUIDANCE;
}

