/**
 * Infographic Prompt Builder
 * Builds prompts for infographic transformations
 */

import { BasePromptBuilder } from './BasePromptBuilder';
import { InfographicVariant } from '../../../components/ModeSelector';
import { StyleFactory } from '../styles/factory';

export class InfographicPromptBuilder extends BasePromptBuilder {
  private variant: InfographicVariant;

  constructor(variant: InfographicVariant = 'kawaii') {
    super();
    this.variant = variant;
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
    this.addSection(`INFOGRAPHIC LAYOUT & DESIGN (WORLD-CLASS BEST PRACTICES):
• Create a professional, optimized infographic layout following design best practices:
  
  STRUCTURAL ELEMENTS:
  - Clear visual hierarchy: Use size, color, and positioning to guide the eye
  - Balanced composition: Apply rule of thirds, golden ratio, and visual weight distribution
  - Readable typography: Use clear, legible fonts with proper sizing hierarchy (headings, subheadings, body text)
  - White space management: Strategic use of negative space for clarity and breathing room
  - Grid system: Align elements to an invisible grid for professional appearance
  
  VISUAL DESIGN:
  - Cute decorative borders with manga panel style and rounded corners
  - Pastel color scheme (soft pink, lavender, baby blue, mint green, peach) with proper contrast ratios
  - Holographic gradient backgrounds that enhance readability
  - ${this.variant === 'y2k-sparkle' ? 'EXTRA sparkles and glitter effects throughout (maximum sparkle variant - use strategically but prominently)' : 'Sparkles and glitter effects used strategically (not overwhelming)'}
  - Cute icons and decorative elements (stars, hearts, flowers) as visual accents
  - Soft shadows and depth effects for dimensional appearance
  - Text in kawaii font style with pastel colors and proper contrast
  
  INFORMATION ARCHITECTURE:
  - Logical flow: Information should flow naturally (top to bottom, left to right)
  - Section separation: Clear visual breaks between different information sections
  - Visual connectors: Use lines, arrows, or visual elements to connect related information
  - Data visualization: If numbers or data are present, use charts, graphs, or visual representations
  - Call-to-action areas: Highlight important information with visual emphasis`);
  }

  private addAestheticSection(): void {
    const aesthetic = StyleFactory.getAesthetic(this.variant);
    this.addSection(aesthetic);
  }

  private addContentSection(): void {
    this.addSection(`CONTENT OPTIMIZATION (ENGAGEMENT-FOCUSED):
• Content structure:
  - Include bilingual text (English and Japanese) if applicable for broader reach
  - Add #MEOWACC hashtag prominently but not intrusively
  - Use concise, scannable text (bullet points, short sentences)
  - Include visual breaks and section headers for easy navigation
  
• Engagement optimization:
  - Create engaging, viral-worthy infographic format optimized for social sharing
  - Use compelling visuals that stop scrolling${this.variant === 'y2k-sparkle' ? ' (enhanced with maximum sparkle effects)' : ''}
  - Include shareable elements (quotes, statistics, visual metaphors)
  - Ensure mobile-friendly aspect ratio (vertical 9:16 or square 1:1 recommended)
  
• Quality assurance:
  - High quality, professional appearance suitable for print and digital
  - Consistent branding and aesthetic throughout
  - Error-free text and proper grammar
  - Optimized for both dark and light mode viewing`);
  }

  private addOutputSection(): void {
    const variantName = this.getVariantName();
    this.addSection(`OUTPUT REQUIREMENTS:
• Professional-grade ${variantName} anime cat girl infographic
• World-class design quality with proper information hierarchy
${this.variant === 'y2k-sparkle' ? '• Maximum sparkle effects for maximum visual impact\n' : ''}• Consistent Y2K aesthetic throughout
• Optimized for maximum engagement and shareability
• #MEOWACC hashtag integrated naturally
• Ready for immediate use across all platforms`);
  }
}

