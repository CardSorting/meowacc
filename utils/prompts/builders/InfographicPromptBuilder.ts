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
      // Level 2: Overzealous storyboard transformation
      this.addSection(`INFOGRAPHIC LAYOUT & DESIGN (LEVEL 2: OVERZEALOUS STORYBOARD TRANSFORMATION):
• CRITICAL: Transform the data into a fun, chaotic, storyboard-style narrative presentation
• Recreate the information as an engaging storyboard slide with maximum kawaii cat moe-moe transformation
• While being overzealous with transformation, STILL RETAIN ALL DATA - just present it as a story narrative:
  
  STORYBOARD TRANSFORMATION:
  - Recreate the infographic as a storyboard slide with multiple panels or sections
  - Transform data points into a narrative story format (e.g., "Once upon a time, the data showed...")
  - Use manga/comic panel style borders and layouts
  - Create visual storytelling elements: characters, scenes, and narrative flow
  - Add speech bubbles, thought bubbles, and narrative text boxes
  - Use dynamic panel layouts with varying sizes and shapes
  
  OVERZEALOUS KAWAII CAT MOE-MOE STYLING:
  - MAXIMUM kawaii transformation: Everything should be cute, fluffy, and moe-moe
  - Add cat characters (nekomimi) throughout as data narrators or mascots
  - Transform charts and graphs into cute, stylized versions with cat themes
  - Use vibrant pastel colors (pink, purple, blue, yellow) throughout
  - Add sparkles, glitter, stars, hearts, and flowers EVERYWHERE (chaotic but fun)
  - Holographic gradients and rainbow effects applied liberally
  - ${this.variant === 'y2k-sparkle' ? 'MAXIMUM sparkle effects - make it sparkle like crazy!' : 'Heavy sparkle effects throughout'}
  - Cute decorative borders, frames, and visual elements covering the entire design
  - Text in playful, kawaii fonts with lots of visual effects
  
  DATA PRESENTATION AS STORY NARRATIVE:
  - Transform statistics into story elements: "The brave data warrior discovered that..."
  - Present comparisons as character interactions or battles
  - Show timelines as a journey or adventure
  - Make processes into a quest or story progression
  - Add narrative context: "In a world where data tells stories..."
  - Use visual metaphors: data as characters, trends as journeys, comparisons as battles
  
  INFORMATION RETENTION (CRITICAL):
  - ALL original data, numbers, and facts MUST be present (just presented differently)
  - Charts and graphs should be transformed but still show the same data
  - Text information should be rephrased as narrative but retain all key points
  - The storyboard format should make the data MORE engaging, not less informative
  - Ensure all original information is accessible and readable despite the transformation`);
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
      this.addSection(`CONTENT OPTIMIZATION (LEVEL 2: STORYBOARD NARRATIVE):
• Content structure:
  - Transform all content into storyboard narrative format
  - Present data as a fun, engaging story with characters and scenes
  - Add #MEOWACC hashtag prominently in the storyboard design
  - Include bilingual text (English and Japanese) in narrative style
  - Use speech bubbles, narrative boxes, and story elements
  
• Engagement optimization:
  - Create maximum viral-worthy storyboard format optimized for social sharing
  - Use overzealous kawaii visuals that stop scrolling${this.variant === 'y2k-sparkle' ? ' (with MAXIMUM sparkle effects everywhere!)' : ' (with heavy sparkle and glitter effects)'}
  - Transform statistics into shareable story moments
  - Make data into memorable narrative scenes
  - Ensure mobile-friendly aspect ratio (vertical 9:16 or square 1:1 recommended)
  
• Quality assurance:
  - High quality storyboard art style with professional polish
  - Consistent overzealous kawaii aesthetic throughout (chaotic but fun!)
  - Error-free narrative text and proper grammar
  - All original data still present and accessible through the story format`);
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
      this.addSection(`OUTPUT REQUIREMENTS (LEVEL 2: STORYBOARD):
• Overzealous ${variantName} anime cat girl storyboard infographic
• Fun, chaotic, narrative presentation that transforms data into a story
• Maximum kawaii cat moe-moe styling throughout (overzealous but fun!)
${this.variant === 'y2k-sparkle' ? '• MAXIMUM sparkle effects everywhere for maximum visual impact!\n' : '• Heavy sparkle and glitter effects throughout\n'}• Consistent overzealous Y2K aesthetic (chaotic but engaging)
• ALL original data retained and presented as narrative story
• Storyboard format that makes data MORE engaging through storytelling
• #MEOWACC hashtag integrated prominently in storyboard design
• Ready for immediate use across all platforms`);
    }
  }
}

