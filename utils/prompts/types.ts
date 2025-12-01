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
  
  // Additional 50 golden era memes
  PEPE_THE_FROG: 'pepe-the-frog',
  WOJAK: 'wojak',
  DAT_BOI: 'dat-boi',
  HARAMBE: 'harambe',
  PEPE_HANDS: 'pepe-hands',
  PEPE_SMUG: 'pepe-smug',
  PEPE_SAD: 'pepe-sad',
  PEPE_HAPPY: 'pepe-happy',
  PEPE_CRYING: 'pepe-crying',
  RARE_PEPE: 'rare-pepe',
  FEELS_GOOD_MAN: 'feels-good-man',
  FEELS_BAD_MAN: 'feels-bad-man',
  PEPE_FEELS: 'pepe-feels',
  WOJAK_FEELS: 'wojak-feels',
  DAT_BOI_UNICYCLE: 'dat-boi-unicycle',
  HARAMBE_TRIBUTE: 'harambe-tribute',
  PEPE_HANDS_UP: 'pepe-hands-up',
  PEPE_SMUG_FACE: 'pepe-smug-face',
  PEPE_SAD_FACE: 'pepe-sad-face',
  PEPE_HAPPY_FACE: 'pepe-happy-face',
  PEPE_CRYING_FACE: 'pepe-crying-face',
  RARE_PEPE_COLLECTION: 'rare-pepe-collection',
  FEELS_GOOD_MAN_PEPE: 'feels-good-man-pepe',
  FEELS_BAD_MAN_PEPE: 'feels-bad-man-pepe',
  PEPE_FROG_CLASSIC: 'pepe-frog-classic',
  WOJAK_FEELS_GUY: 'wojak-feels-guy',
  DAT_BOI_MEME: 'dat-boi-meme',
  HARAMBE_MEME: 'harambe-meme',
  PEPE_HANDS_MEME: 'pepe-hands-meme',
  PEPE_SMUG_MEME: 'pepe-smug-meme',
  PEPE_SAD_MEME: 'pepe-sad-meme',
  PEPE_HAPPY_MEME: 'pepe-happy-meme',
  PEPE_CRYING_MEME: 'pepe-crying-meme',
  RARE_PEPE_MEME: 'rare-pepe-meme',
  FEELS_GOOD_MAN_MEME: 'feels-good-man-meme',
  FEELS_BAD_MAN_MEME: 'feels-bad-man-meme',
  PEPE_FROG_MEME: 'pepe-frog-meme',
  WOJAK_MEME: 'wojak-meme',
  DAT_BOI_CLASSIC: 'dat-boi-classic',
  HARAMBE_CLASSIC: 'harambe-classic',
  PEPE_HANDS_CLASSIC: 'pepe-hands-classic',
  PEPE_SMUG_CLASSIC: 'pepe-smug-classic',
  PEPE_SAD_CLASSIC: 'pepe-sad-classic',
  PEPE_HAPPY_CLASSIC: 'pepe-happy-classic',
  PEPE_CRYING_CLASSIC: 'pepe-crying-classic',
  RARE_PEPE_CLASSIC: 'rare-pepe-classic',
  FEELS_GOOD_MAN_CLASSIC: 'feels-good-man-classic',
  FEELS_BAD_MAN_CLASSIC: 'feels-bad-man-classic',
  PEPE_FROG_V2: 'pepe-frog-v2',
  WOJAK_V2: 'wojak-v2',
  DAT_BOI_V2: 'dat-boi-v2',
  HARAMBE_V2: 'harambe-v2',
  ANGRY_GRANDMA: 'angry-grandma',
  BAD_TIME_SKELETON: 'bad-time-skeleton',
  BERNIE_SANDERS_MITTENS: 'bernie-sanders-mittens',
  BLINK_182_ALBUM_COVER: 'blink-182-album-cover',
  BLUE_DA_BA_DEE: 'blue-da-ba-dee',
  BUT_THATS_NONE_OF_MY_BUSINESS: 'but-thats-none-of-my-business',
  CAPTAIN_PICARD_FACEPALM: 'captain-picard-facepalm',
  CHAD: 'chad',
  CONCERNED_TOM: 'concerned-tom',
  CREEPY_SMILE: 'creepy-smile',
  DANK_MEMES: 'dank-memes',
  DOGE_V2: 'doge-v2',
  DRAGON_BALL_Z: 'dragon-ball-z',
  ELON_MUSK_TESLA: 'elon-musk-tesla',
  EVERYTHING_IS_FINE: 'everything-is-fine',
  FACEBOOK_MOM: 'facebook-mom',
  FEELS_MAN: 'feels-man',
  GABEN: 'gaben',
  GENTLEMAN_SQUIDWARD: 'gentleman-squidward',
  GOOD_GUY_GREG_V2: 'good-guy-greg-v2',
  HAPPY_MERCHANT: 'happy-merchant',
  HIDDEN_AGENDA_OWL: 'hidden-agenda-owl',
  HITLER_REACTS: 'hitler-reacts',
  I_DONT_ALWAYS: 'i-dont-always',
  I_SEE_WHAT_YOU_DID_THERE: 'i-see-what-you-did-there',
  INSPECTOR_GADGET: 'inspector-gadget',
  INTERNET_EXPLORER: 'internet-explorer',
  JACKIE_CHAN_WTF: 'jackie-chan-wtf',
  JIMMY_NEUTRON: 'jimmy-neutron',
  JOHN_CENA: 'john-cena',
  KANYE_WEST: 'kanye-west',
  KAREN: 'karen',
  KEVIN_HART: 'kevin-hart',
  LADY_CRYING_V2: 'lady-crying-v2',
  LENNY_FACE: 'lenny-face',
  LOSS: 'loss',
  MEGAMIND: 'megamind',
  MEME_MAN: 'meme-man',
  NARUTO: 'naruto',
  NICE_GUY: 'nice-guy',
  NUTS_AND_BOLTS: 'nuts-and-bolts',
  OLD_SPICE: 'old-spice',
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
