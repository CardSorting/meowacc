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
 * Meme variant types - Golden Era meme formats
 * 87 total meme formats from the golden age of memes (2000s-2010s)
 */
export const MemeVariant = {
  // Original 12
  DRAKE: 'drake',
  DISTRACTED_BOYFRIEND: 'distracted-boyfriend',
  SUCCESS_KID: 'success-kid',
  BAD_LUCK_BRIAN: 'bad-luck-brian',
  TWO_BUTTONS: 'two-buttons',
  CHANGE_MY_MIND: 'change-my-mind',
  THIS_IS_FINE: 'this-is-fine',
  EXPANDING_BRAIN: 'expanding-brain',
  DRAKE_HOTLINE: 'drake-hotline',
  WONKA: 'wonka',
  ANCIENT_ALIENS: 'ancient-aliens',
  CLASSIC: 'classic',
  
  // Additional 25 golden era memes
  FIRST_WORLD_PROBLEMS: 'first-world-problems',
  SOCIALLY_AWKWARD_PENGUIN: 'socially-awkward-penguin',
  GOOD_GUY_GREG: 'good-guy-greg',
  SCUMBAG_STEVE: 'scumbag-steve',
  OVERLY_ATTACHED_GIRLFRIEND: 'overly-attached-girlfriend',
  Y_U_NO: 'y-u-no',
  PHILOSORAPTOR: 'philosoraptor',
  FOREVER_ALONE: 'forever-alone',
  TROLLFACE: 'trollface',
  ME_GUSTA: 'me-gusta',
  POKER_FACE: 'poker-face',
  CEREAL_GUY: 'cereal-guy',
  HIDE_THE_PAIN_HAROLD: 'hide-the-pain-harold',
  ERMAHGERD: 'ermahgerd',
  CONFESSION_BEAR: 'confession-bear',
  ACTUAL_ADVICE_MALLARD: 'actual-advice-mallard',
  PARANOID_PARROT: 'paranoid-parrot',
  INSANITY_WOLF: 'insanity-wolf',
  SCUMBAG_BRAIN: 'scumbag-brain',
  SOCIAL_AWKWARD_AWESOME: 'social-awkward-awesome',
  FRIENDZONE_FROG: 'friendzone-frog',
  COLLEGE_FRESHMAN: 'college-freshman',
  LADY_CRYING: 'lady-crying',
  DISASTER_GIRL: 'disaster-girl',
  EVIL_KERMIT: 'evil-kermit',
  
  // Additional 50 golden era memes
  RAGE_COMIC: 'rage-comic',
  OKAY_GUY: 'okay-guy',
  CHALLENGE_ACCEPTED: 'challenge-accepted',
  NOT_SURE_IF: 'not-sure-if',
  FRY_SQUINTING: 'fry-squinting',
  ONE_DOES_NOT_SIMPLY: 'one-does-not-simply',
  TEN_GUY: '10-guy',
  SCUMBAG_STACY: 'scumbag-stacy',
  GOOD_GIRL_GINA: 'good-girl-gina',
  SUCCESSFUL_BLACK_MAN: 'successful-black-man',
  FIRST_DAY_ON_INTERNET: 'first-day-on-internet',
  MUSCLE_RAGE: 'muscle-rage',
  DERP: 'derp',
  DERPINA: 'derpina',
  FUUUU: 'fuuuu',
  YAO_MING: 'yao-ming',
  CHUCK_NORRIS: 'chuck-norris',
  EPIC_WIN: 'epic-win',
  EPIC_FAIL: 'epic-fail',
  LIKE_A_BOSS: 'like-a-boss',
  COOL_STORY_BRO: 'cool-story-bro',
  DEAL_WITH_IT: 'deal-with-it',
  NOT_BAD: 'not-bad',
  I_KNOW_THAT_FEEL_BRO: 'i-know-that-feel-bro',
  SAD_KEANU: 'sad-keanu',
  COURAGE_WOLF: 'courage-wolf',
  ADVICE_DOG: 'advice-dog',
  BUSINESS_CAT: 'business-cat',
  LOL_CATS: 'lol-cats',
  NYAN_CAT: 'nyan-cat',
  DOGE: 'doge',
  GRUMPY_CAT: 'grumpy-cat',
  SUCCESSFUL_AFRICAN: 'successful-african',
  UNHELPFUL_HIGH_SCHOOL_TEACHER: 'unhelpful-high-school-teacher',
  OVERLY_MANLY_MAN: 'overly-manly-man',
  SOCIALLY_AWESOME_PENGUIN: 'socially-awesome-penguin',
  AWKWARD_MOMENT_SEAL: 'awkward-moment-seal',
  BAD_JOKE_EEL: 'bad-joke-eel',
  BRACE_YOURSELVES: 'brace-yourselves',
  MATRIX_MORPHEUS: 'matrix-morpheus',
  PICARD_FACEPALM: 'picard-facepalm',
  SPARTA_LEONIDAS: 'sparta-leonidas',
  DISAPPOINTED_BLACK_GUY: 'disappointed-black-guy',
  EXCITED_MINIONS: 'excited-minions',
  MOCKING_SPONGEBOB: 'mocking-spongebob',
  DRAKE_NO: 'drake-no',
  DRAKE_YES: 'drake-yes',
  IS_THIS_A_PIGEON: 'is-this-a-pigeon',
  SURPRISED_PIKACHU: 'surprised-pikachu',
  DISTRACTED_BOYFRIEND_GIRL: 'distracted-boyfriend-girl',
  RANDOM: 'random', // Special variant for random selection
} as const;

export type MemeVariant = typeof MemeVariant[keyof typeof MemeVariant];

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
  readonly memeVariants?: readonly MemeVariant[];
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
  readonly memeVariant?: MemeVariant;
  readonly isPreservation?: boolean;
}
