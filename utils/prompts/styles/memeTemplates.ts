/**
 * Meme Templates
 * Detailed descriptions of classic golden era meme formats
 * 37 total meme formats from the golden age of memes (2000s-2010s)
 */

import type { MemeVariant } from '../types';

/**
 * Meme template descriptions
 */
export const MEME_TEMPLATES: Readonly<Record<MemeVariant, string>> = {
  // Original 12
  drake: `DRAKE POINTING FORMAT:
• Two-panel comparison format
• Left panel: Character pointing down (disapproving/rejecting)
• Right panel: Character pointing up (approving/accepting)
• Top text: Setup or first option (usually negative)
• Bottom text: Second option (usually positive/preferred)
• Character: Drake or similar character in pointing pose
• Background: Simple, often gradient or solid color
• Text placement: Top text above left panel, bottom text above right panel`,

  'distracted-boyfriend': `DISTRACTED BOYFRIEND FORMAT:
• Three-character format showing a situation
• Left: Boyfriend looking at attractive person (distracted)
• Center: Girlfriend looking at boyfriend (disappointed/angry)
• Right: Attractive person looking at viewer (confident)
• Text: Usually describes the situation or comparison
• Background: Simple, often outdoor or public setting
• Composition: Horizontal layout with clear character separation`,

  'success-kid': `SUCCESS KID FORMAT:
• Single character format
• Character: Young child with confident/fist-pump pose
• Expression: Triumphant, confident, or satisfied
• Background: Simple, often beach or outdoor setting
• Top text: Setup or situation
• Bottom text: Success or achievement
• Composition: Character centered, text above and below`,

  'bad-luck-brian': `BAD LUCK BRIAN FORMAT:
• Single character format
• Character: Young person with awkward/unfortunate expression
• Expression: Disappointed, awkward, or unlucky
• Background: Simple, often school photo or plain background
• Top text: Setup or situation (seems positive)
• Bottom text: Unfortunate outcome or twist
• Composition: Character centered, text above and below`,

  'two-buttons': `TWO BUTTONS FORMAT:
• Two-button choice format
• Two large buttons side by side
• Left button: First option (usually labeled)
• Right button: Second option (usually labeled)
• Character: Person looking conflicted or thinking
• Text: Usually describes the dilemma or choice
• Background: Simple, often solid color or minimal pattern
• Composition: Buttons prominent, character smaller or in corner`,

  'change-my-mind': `CHANGE MY MIND FORMAT:
• Single character at table format
• Character: Person sitting at table with confident expression
• Table: Simple table with sign or text
• Sign text: Controversial or opinionated statement
• Background: Simple, often plain or minimal
• Text: "Change my mind" or similar challenge
• Composition: Character and table centered, text prominent`,

  'this-is-fine': `THIS IS FINE FORMAT:
• Single character in situation format
• Character: Dog or character in room with fire
• Expression: Calm, accepting, or resigned
• Situation: Room on fire or chaotic situation
• Text: "This is fine" or similar acceptance phrase
• Background: Fire or chaotic environment
• Composition: Character centered, situation visible, text prominent`,

  'expanding-brain': `EXPANDING BRAIN FORMAT:
• Multi-panel progression format
• 4 panels showing increasing levels of understanding
• Each panel: Brain getting larger or more complex
• Text: Each panel has text describing increasing sophistication
• Background: Simple, often dark or space-themed
• Composition: Vertical stack of panels, text in each panel
• Progression: Bottom (small brain) to top (big brain)`,

  'drake-hotline': `DRAKE HOTLINE BLING FORMAT:
• Two-panel format with phone
• Left panel: Character rejecting phone call (pointing away)
• Right panel: Character accepting phone call (pointing toward)
• Character: Drake or similar in music video pose
• Background: Often colorful, music video aesthetic
• Text: Top and bottom text describing choices
• Composition: Similar to drake pointing but with phone context`,

  wonka: `WONKA FORMAT:
• Single character format
• Character: Willy Wonka with condescending expression
• Expression: Smug, condescending, or sarcastic
• Background: Simple, often colorful or whimsical
• Text: Sarcastic or condescending statement
• Composition: Character prominent, text below
• Style: Often colorful, whimsical aesthetic`,

  'ancient-aliens': `ANCIENT ALIENS FORMAT:
• Single character format
• Character: Giorgio Tsoukalos with wild hair and pointing
• Expression: Excited, passionate, or intense
• Background: Simple, often space or historical themed
• Text: "Ancient Aliens" or similar statement
• Composition: Character prominent, text below
• Style: Often dramatic or intense`,

  classic: `CLASSIC MEME FORMAT:
• Generic classic meme format
• Flexible composition based on content
• Impact font text
• High contrast colors
• Simple, clear layout
• Top and/or bottom text
• Character or subject centered
• Background: Simple, uncluttered`,

  // Additional 25 golden era memes
  'first-world-problems': `FIRST WORLD PROBLEMS FORMAT:
• Single character format
• Character: Person with frustrated/annoyed expression
• Expression: Mildly annoyed, first-world problem face
• Background: Simple, often modern/comfortable setting
• Top text: "First World Problems:" or setup
• Bottom text: Minor inconvenience or trivial problem
• Composition: Character centered, text above and below
• Style: Sarcastic, self-aware humor`,

  'socially-awkward-penguin': `SOCIALLY AWKWARD PENGUIN FORMAT:
• Single character format
• Character: Penguin with awkward expression
• Expression: Awkward, uncomfortable, or socially inept
• Background: Simple, often plain or minimal
• Top text: Social situation or context
• Bottom text: Awkward response or action
• Composition: Character centered, text above and below
• Style: Relatable awkward situations`,

  'good-guy-greg': `GOOD GUY GREG FORMAT:
• Single character format
• Character: Person with friendly, helpful expression
• Expression: Genuine, kind, or helpful
• Background: Simple, often plain or minimal
• Top text: Situation or context
• Bottom text: Unexpectedly helpful or kind action
• Composition: Character centered, text above and below
• Style: Positive, wholesome meme`,

  'scumbag-steve': `SCUMBAG STEVE FORMAT:
• Single character format
• Character: Person with scumbag hat and expression
• Expression: Selfish, inconsiderate, or rude
• Background: Simple, often plain or minimal
• Top text: Situation or context
• Bottom text: Selfish or inconsiderate action
• Composition: Character centered, text above and below
• Style: Negative behavior meme`,

  'overly-attached-girlfriend': `OVERLY ATTACHED GIRLFRIEND FORMAT:
• Single character format
• Character: Girlfriend with intense, clingy expression
• Expression: Overly attached, possessive, or intense
• Background: Simple, often plain or minimal
• Top text: Normal situation or statement
• Bottom text: Overly attached response or reaction
• Composition: Character centered, text above and below
• Style: Relationship humor, clingy behavior`,

  'y-u-no': `Y U NO FORMAT:
• Single character format
• Character: Rage comic character with pointing gesture
• Expression: Frustrated, questioning, or angry
• Background: Simple, often plain or minimal
• Text: "Y U NO" followed by action or statement
• Composition: Character prominent, text integrated
• Style: Rage comic aesthetic, broken English`,

  philosoraptor: `PHILOSORAPTOR FORMAT:
• Single character format
• Character: Raptor with thoughtful, philosophical expression
• Expression: Thoughtful, contemplative, or philosophical
• Background: Simple, often plain or minimal
• Top text: Philosophical question or setup
• Bottom text: Deep thought or realization
• Composition: Character centered, text above and below
• Style: Philosophical humor, deep thoughts`,

  'forever-alone': `FOREVER ALONE FORMAT:
• Single character format
• Character: Rage comic character with sad, lonely expression
• Expression: Sad, lonely, or isolated
• Background: Simple, often plain or minimal
• Text: "Forever Alone" or similar lonely statement
• Composition: Character centered, text below
• Style: Rage comic aesthetic, loneliness humor`,

  trollface: `TROLLFACE FORMAT:
• Single character format
• Character: Trollface with mischievous, trolling expression
• Expression: Smug, mischievous, or trolling
• Background: Simple, often plain or minimal
• Text: Trolling statement or action
• Composition: Character prominent, text below
• Style: Classic trolling meme, mischievous humor`,

  'me-gusta': `ME GUSTA FORMAT:
• Single character format
• Character: Rage comic character with weird satisfied expression
• Expression: Weirdly satisfied, creepy, or disturbing
• Background: Simple, often plain or minimal
• Text: "Me gusta" or weird satisfaction statement
• Composition: Character centered, text below
• Style: Rage comic aesthetic, weird satisfaction`,

  'poker-face': `POKER FACE FORMAT:
• Single character format
• Character: Person with completely neutral expression
• Expression: Completely neutral, emotionless, or stoic
• Background: Simple, often plain or minimal
• Top text: Situation or context
• Bottom text: Statement that should have emotion but doesn't
• Composition: Character centered, text above and below
• Style: Deadpan humor, emotionless reactions`,

  'cereal-guy': `CEREAL GUY FORMAT:
• Single character format
• Character: Person eating cereal with judgmental expression
• Expression: Judgmental, disapproving, or condescending
• Background: Simple, often kitchen or dining setting
• Top text: Situation or statement
• Bottom text: Judgmental response or reaction
• Composition: Character centered, text above and below
• Style: Judgmental humor, condescending reactions`,

  'hide-the-pain-harold': `HIDE THE PAIN HAROLD FORMAT:
• Single character format
• Character: Harold with forced smile hiding pain
• Expression: Forced smile, hiding pain, or fake happiness
• Background: Simple, often plain or minimal
• Top text: Situation or context
• Bottom text: Statement that requires hiding pain
• Composition: Character centered, text above and below
• Style: Forced positivity, hiding emotions`,

  ermahgerd: `ERMAHGERD FORMAT:
• Single character format
• Character: Girl with excited, over-the-top expression
• Expression: Extremely excited, over-the-top, or enthusiastic
• Background: Simple, often plain or minimal
• Text: "ERMAHGERD" followed by excited statement in phonetic spelling
• Composition: Character centered, text below
• Style: Over-excited, phonetic spelling humor`,

  'confession-bear': `CONFESSION BEAR FORMAT:
• Single character format
• Character: Bear with confessional expression
• Expression: Guilty, confessional, or admitting something
• Background: Simple, often plain or minimal
• Top text: "Confession Bear:" or setup
• Bottom text: Confession or admission
• Composition: Character centered, text above and below
• Style: Confessional humor, admitting things`,

  'actual-advice-mallard': `ACTUAL ADVICE MALLARD FORMAT:
• Single character format
• Character: Mallard duck with helpful expression
• Expression: Helpful, wise, or advisory
• Background: Simple, often plain or minimal
• Top text: "Actual Advice Mallard:" or setup
• Bottom text: Actual helpful advice
• Composition: Character centered, text above and below
• Style: Helpful advice, wholesome content`,

  'paranoid-parrot': `PARANOID PARROT FORMAT:
• Single character format
• Character: Parrot with paranoid, worried expression
• Expression: Paranoid, worried, or anxious
• Background: Simple, often plain or minimal
• Top text: Situation or context
• Bottom text: Paranoid thought or worry
• Composition: Character centered, text above and below
• Style: Paranoia humor, anxiety memes`,

  'insanity-wolf': `INSANITY WOLF FORMAT:
• Single character format
• Character: Wolf with insane, extreme expression
• Expression: Insane, extreme, or over-the-top
• Background: Simple, often plain or minimal
• Top text: Situation or context
• Bottom text: Insane or extreme response/action
• Composition: Character centered, text above and below
• Style: Extreme humor, over-the-top reactions`,

  'scumbag-brain': `SCUMBAG BRAIN FORMAT:
• Single character format
• Character: Brain with scumbag expression
• Expression: Selfish, inconsiderate, or scumbag-like
• Background: Simple, often plain or minimal
• Top text: Situation or context
• Bottom text: Scumbag thought or action
• Composition: Character centered, text above and below
• Style: Self-sabotage humor, bad decisions`,

  'social-awkward-awesome': `SOCIAL AWKWARD AWESOME FORMAT:
• Two-panel format
• Left panel: Socially awkward situation
• Right panel: Awesome outcome or result
• Character: Same character in both panels
• Text: Top text describes awkwardness, bottom text describes awesomeness
• Background: Simple, often plain or minimal
• Composition: Side-by-side panels showing contrast
• Style: Awkward to awesome transformation`,

  'friendzone-frog': `FRIENDZONE FROG FORMAT:
• Single character format
• Character: Frog with sad, friendzoned expression
• Expression: Sad, rejected, or friendzoned
• Background: Simple, often plain or minimal
• Top text: Situation or context
• Bottom text: Friendzone statement or rejection
• Composition: Character centered, text above and below
• Style: Friendzone humor, rejection memes`,

  'college-freshman': `COLLEGE FRESHMAN FORMAT:
• Single character format
• Character: College student with naive, excited expression
• Expression: Naive, excited, or inexperienced
• Background: Simple, often college or school setting
• Top text: Situation or context
• Bottom text: Naive or inexperienced response
• Composition: Character centered, text above and below
• Style: College humor, naivety memes`,

  'lady-crying': `LADY CRYING FORMAT:
• Single character format
• Character: Lady with crying, emotional expression
• Expression: Crying, emotional, or distressed
• Background: Simple, often plain or minimal
• Top text: Situation or context
• Bottom text: Emotional response or statement
• Composition: Character centered, text above and below
• Style: Emotional humor, crying reactions`,

  'disaster-girl': `DISASTER GIRL FORMAT:
• Single character format
• Character: Young girl with mischievous smile in front of disaster
• Expression: Mischievous, knowing, or evil smile
• Background: Fire or disaster in background
• Text: Statement about causing or enjoying disaster
• Composition: Character prominent, disaster visible, text below
• Style: Mischievous humor, disaster memes`,

  'evil-kermit': `EVIL KERMIT FORMAT:
• Two-panel format
• Left panel: Normal Kermit with good advice
• Right panel: Evil Kermit with bad advice
• Character: Kermit in both panels (normal vs evil)
• Text: Top text is good advice, bottom text is evil temptation
• Background: Simple, often plain or minimal
• Composition: Side-by-side panels showing good vs evil
• Style: Temptation humor, good vs evil contrast`,

  random: `RANDOM MEME FORMAT:
• Randomly selected from all available meme formats
• System will choose appropriate template based on content
• Follows classic golden era meme aesthetic
• Impact font text
• High contrast colors
• Simple, clear layout
• Template structure matches selected format`,
} as const;

/**
 * Gets meme template description
 */
export function getMemeTemplate(variant: MemeVariant): string {
  return MEME_TEMPLATES[variant] || MEME_TEMPLATES.classic;
}

/**
 * Gets all available meme variants (excluding 'random')
 */
export function getAvailableMemeVariants(): readonly MemeVariant[] {
  return Object.keys(MEME_TEMPLATES).filter(v => v !== 'random') as MemeVariant[];
}

/**
 * Gets random meme variant
 * Excludes 'random' and 'classic' from random selection
 */
export function getRandomMemeVariant(): MemeVariant {
  const variants = getAvailableMemeVariants().filter(
    v => v !== 'random' && v !== 'classic'
  );
  const randomIndex = Math.floor(Math.random() * variants.length);
  return variants[randomIndex]!;
}

/**
 * Gets random meme variant including all options
 */
export function getRandomMemeVariantIncludingClassic(): MemeVariant {
  const variants = getAvailableMemeVariants();
  const randomIndex = Math.floor(Math.random() * variants.length);
  return variants[randomIndex]!;
}
