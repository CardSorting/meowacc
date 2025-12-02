/**
 * Infographic Prompt Builder
 * Builds prompts for infographic transformations
 */

import { BasePromptBuilder } from './BasePromptBuilder';
import { InfographicVariant, InfographicIntensity } from '../../../components/ModeSelector';
import { StyleFactory } from '../styles/factory';

export class InfographicPromptBuilder extends BasePromptBuilder {
  private variant: InfographicVariant;
  private intensity: InfographicIntensity;

  constructor(variant: InfographicVariant = 'kawaii', intensity: InfographicIntensity = 1) {
    super();
    this.variant = variant;
    this.intensity = intensity;
  }

  build(): string {
    this.addHeader();
    this.addTransformationSection();
    this.addLayoutSection();
    this.addAestheticSection();
    this.addContentSection();
    this.addOutputSection();
    return this.combineSections();
  }

  private addHeader(): void {
    const variantName = this.getVariantName();
    this.addSection(`Transform this image into a professional, world-class ${variantName} anime cat girl infographic with Y2K aesthetic optimized for maximum engagement and visual appeal.

═══════════════════════════════════════════════════════════════
INFOGRAPHIC TRANSFORMATION - ${variantName.toUpperCase()} VARIANT
═══════════════════════════════════════════════════════════════`);
  }

  private getVariantName(): string {
    switch (this.variant) {
      case 'kawaii':
        return 'kawaii';
      case 'nekomimi':
        return 'nekomimi';
      case 'y2k-sparkle':
        return 'Y2K sparkle';
      default:
        return 'kawaii';
    }
  }

  private addTransformationSection(): void {
    const transformation = StyleFactory.getTransformation(this.variant);
    this.addSection(transformation);
  }

  private addLayoutSection(): void {
    if (this.intensity === 1) {
      // Level 1: Subtle - Retain all info and add small elements
      this.addSection(`INFOGRAPHIC LAYOUT & DESIGN (LEVEL 1: SUBTLE ENHANCEMENT):
• CRITICAL: Retain ALL original information and data exactly as presented
• Add subtle kawaii cat moe-moe styling elements without disrupting the core information:
  
  PRESERVATION REQUIREMENTS:
  - Keep all original text, numbers, charts, and data visualizations intact
  - Maintain the original layout structure and information hierarchy
  - Preserve all factual content and data points exactly as shown
  - Do NOT remove or alter any information - only enhance visually
  
  SUBTLE KAWAII ENHANCEMENTS:
  - Add small decorative elements: tiny stars, hearts, sparkles in corners and margins
  - Soft pastel color accents (pink, lavender, blue) applied subtly to backgrounds and borders
  - Cute icons and emoji-style elements as small visual accents (not replacing content)
  - Gentle rounded corners and soft shadows for a kawaii feel
  - Small cat ear or nekomimi decorative elements in headers or corners
  - Holographic gradient effects applied subtly to backgrounds (not overwhelming)
  - ${this.variant === 'y2k-sparkle' ? 'Extra sparkles used strategically in margins and decorative areas' : 'Minimal sparkles used as subtle accents'}
  
  INFORMATION ARCHITECTURE (PRESERVED):
  - Maintain original logical flow and section structure
  - Keep all original visual connectors, charts, and data representations
  - Preserve original typography hierarchy (enhance colors subtly, keep readability)
  - Original data visualization must remain fully functional and readable`);
    } else {
      // Level 2: EXTREME CHAOTIC corporate-meets-gyaru cat girl transformation
      this.addSection(`INFOGRAPHIC LAYOUT & DESIGN (LEVEL 2: EXTREME CHAOTIC CORPORATE × GYARU CAT GIRL TRANSFORMATION):
• CRITICAL: Transform the data into a MAJOR CRAZY SCENE of corporate meeting meets gyaru cat girls
• Create an absolutely chaotic, over-the-top storyboard where corporate data collides with gyaru fashion and nekomimi cat girls
• This should be INSANELY CHAOTIC but STILL RETAIN ALL DATA - present it through this wild corporate/gyaru/cat girl mashup:
  
  THE CHAOTIC SCENE:
  - Transform the entire infographic into a CRAZY CORPORATE MEETING SCENE
  - Picture a wild corporate boardroom or office space filled with GYARU CAT GIRLS (nekomimi)
  - Gyaru style: Tanned skin, dramatic makeup, flashy fashion, platform shoes, bleached hair, super glamorous
  - Cat girls (nekomimi) with fluffy cat ears, tails, and kawaii features
  - Corporate setting: Boardroom tables, presentation screens, charts on walls, business attire mixed with gyaru fashion
  - CHAOTIC ELEMENTS: Papers flying, sparkles everywhere, dramatic poses, exaggerated expressions, wild energy
  
  STORYBOARD TRANSFORMATION (EXTREME):
  - Recreate as a manga/comic storyboard showing a CRAZY CORPORATE MEETING
  - Multiple panels showing different "scenes" of the meeting
  - Gyaru cat girls presenting data, arguing about statistics, dramatically reacting to numbers
  - Speech bubbles with corporate jargon mixed with gyaru slang and cat puns
  - Thought bubbles showing their reactions to the data
  - Dynamic action lines, speed lines, and dramatic effects
  - Panels showing different aspects of the data as different "meeting moments"
  
  GYARU CAT GIRL CHARACTERS:
  - Multiple gyaru cat girl characters throughout the scene
  - Each representing different data points or sections
  - Gyaru fashion: Platform boots, mini skirts, crop tops, lots of accessories, dramatic hair
  - Cat features: Fluffy nekomimi ears, tails, sometimes paw gloves
  - Dramatic poses: Hands on hips, pointing dramatically, shocked expressions, victory poses
  - Each character has distinct gyaru style: different hair colors (blonde, pink, purple), different fashion choices
  
  CORPORATE × GYARU CHAOS:
  - Corporate elements: Business suits mixed with gyaru fashion, boardroom tables, presentation screens
  - Data charts and graphs displayed on screens, whiteboards, or held by characters
  - Meeting room setting with chairs, tables, but everything is CHAOTIC and over-the-top
  - Corporate jargon in speech bubbles: "Q4 results", "ROI", "KPIs", "synergy" - but said by gyaru cat girls
  - Business presentations being given by dramatically posed gyaru cat girls
  - Numbers and statistics shown as props, signs, or visual elements in the scene
  
  EXTREME KAWAII × GYARU STYLING:
  - MAXIMUM chaos: Sparkles, glitter, stars, hearts, flowers EVERYWHERE
  - Holographic gradients and rainbow effects covering everything
  - ${this.variant === 'y2k-sparkle' ? 'ABSOLUTELY MAXIMUM sparkle effects - make it sparkle like INSANE!' : 'EXTREME sparkle effects throughout - maximum glitter and shine'}
  - Vibrant colors: Hot pink, neon purple, electric blue, gold, silver - gyaru color palette
  - Dramatic lighting effects, lens flares, glow effects
  - Text in bold, flashy fonts with lots of visual effects
  - Decorative borders with gyaru patterns: zebra stripes, leopard print, stars, hearts
  
  DATA AS CORPORATE MEETING CHAOS:
  - Transform statistics into "meeting moments": "The CEO cat girl announced that sales increased by..."
  - Present comparisons as "debates" between gyaru cat girls in the meeting
  - Show timelines as "meeting agenda" or "presentation sequence"
  - Make processes into "meeting discussions" or "corporate decisions"
  - Charts and graphs shown on presentation screens, whiteboards, or held by characters
  - Numbers displayed as dramatic reveals, shocking announcements, or heated discussions
  - Data points as props: Signs, banners, documents being waved around
  
  INFORMATION RETENTION (CRITICAL):
  - ALL original data, numbers, and facts MUST be present (just presented in this chaotic scene)
  - Charts and graphs should be visible in the scene (on screens, boards, or as props)
  - Text information should be in speech bubbles, signs, or presentation materials
  - The chaotic corporate/gyaru/cat girl format should make the data MORE engaging and memorable
  - Ensure all original information is accessible through the scene, speech bubbles, and visual elements`);
    }
  }

  private addAestheticSection(): void {
    const aesthetic = StyleFactory.getAesthetic(this.variant);
    this.addSection(aesthetic);
  }

  private addContentSection(): void {
    if (this.intensity === 1) {
      this.addSection(`CONTENT OPTIMIZATION (LEVEL 1: SUBTLE):
• Content structure:
  - Preserve all original text and information exactly
  - Add #MEOWACC hashtag subtly (in a corner or footer, not intrusive)
  - Include bilingual text (English and Japanese) if space allows
  - Maintain original text formatting and structure
  
• Engagement optimization:
  - Enhance readability with subtle kawaii styling
  - Add small visual interest elements without overwhelming
  - Keep professional appearance while adding cute touches
  - Ensure mobile-friendly aspect ratio (vertical 9:16 or square 1:1 recommended)
  
• Quality assurance:
  - High quality, professional appearance suitable for print and digital
  - Consistent subtle kawaii aesthetic throughout
  - Error-free text and proper grammar
  - All original information remains fully accessible`);
    } else {
      this.addSection(`CONTENT OPTIMIZATION (LEVEL 2: EXTREME CHAOTIC CORPORATE × GYARU CAT GIRL):
• Content structure:
  - Transform all content into a CRAZY CORPORATE MEETING SCENE with gyaru cat girls
  - Present data through dramatic meeting moments, presentations, and character interactions
  - Add #MEOWACC hashtag prominently in the chaotic scene design
  - Include bilingual text (English and Japanese) in speech bubbles and signs
  - Use corporate meeting elements: presentations, discussions, dramatic reveals
  
• Engagement optimization:
  - Create MAXIMUM viral-worthy chaotic scene format optimized for social sharing
  - Use EXTREME overzealous gyaru × kawaii visuals that stop scrolling${this.variant === 'y2k-sparkle' ? ' (with ABSOLUTELY MAXIMUM sparkle effects everywhere - INSANE sparkle!)' : ' (with EXTREME sparkle and glitter effects throughout)'}
  - Transform statistics into dramatic "meeting announcements" or "corporate reveals"
  - Make data into memorable chaotic scenes with gyaru cat girls reacting dramatically
  - Ensure mobile-friendly aspect ratio (vertical 9:16 or square 1:1 recommended)
  
• The chaotic scene should include:
  - Multiple gyaru cat girl characters in corporate setting
  - Dramatic poses, expressions, and interactions
  - Corporate meeting elements: tables, screens, presentations, documents
  - Data displayed as meeting content: charts on screens, numbers in speech bubbles, statistics as props
  - Wild energy: papers flying, sparkles everywhere, exaggerated reactions
  - Gyaru fashion elements: platform shoes, dramatic makeup, flashy outfits, accessories
  
• Quality assurance:
  - High quality manga/comic art style with professional polish
  - Consistent EXTREME chaotic gyaru × kawaii aesthetic throughout (INSANELY chaotic but fun!)
  - Error-free text in speech bubbles and corporate elements
  - All original data still present and accessible through the chaotic corporate meeting scene`);
    }
  }

  private addOutputSection(): void {
    const variantName = this.getVariantName();
    if (this.intensity === 1) {
      this.addSection(`OUTPUT REQUIREMENTS (LEVEL 1: SUBTLE):
• Professional-grade ${variantName} anime cat girl infographic with subtle enhancements
• World-class design quality with ALL original information preserved
• Subtle kawaii styling that enhances without overwhelming
${this.variant === 'y2k-sparkle' ? '• Strategic sparkle effects as accents\n' : ''}• Consistent subtle Y2K aesthetic throughout
• All original data and information fully accessible and readable
• #MEOWACC hashtag integrated subtly
• Ready for immediate use across all platforms`);
    } else {
      this.addSection(`OUTPUT REQUIREMENTS (LEVEL 2: EXTREME CHAOTIC CORPORATE × GYARU CAT GIRL):
• INSANELY CHAOTIC ${variantName} gyaru cat girl corporate meeting storyboard infographic
• MAJOR CRAZY SCENE of corporate meeting meets gyaru fashion meets nekomimi cat girls
• EXTREME overzealous transformation: corporate data presented through wild gyaru cat girl meeting chaos
• Maximum gyaru × kawaii cat moe-moe styling throughout (INSANELY chaotic but fun!)
${this.variant === 'y2k-sparkle' ? '• ABSOLUTELY MAXIMUM sparkle effects EVERYWHERE for INSANE visual impact!\n' : '• EXTREME sparkle and glitter effects throughout - maximum chaos!\n'}• Consistent EXTREME chaotic gyaru × Y2K aesthetic (INSANELY chaotic but engaging)
• Corporate meeting setting with gyaru cat girls presenting, discussing, and reacting to data
• ALL original data retained and presented through the chaotic corporate meeting scene
• Data shown in speech bubbles, presentation screens, signs, and visual elements
• Storyboard format that makes data MORE engaging through this wild corporate/gyaru/cat girl mashup
• #MEOWACC hashtag integrated prominently in the chaotic scene design
• Ready for immediate use across all platforms`);
    }
  }
}

