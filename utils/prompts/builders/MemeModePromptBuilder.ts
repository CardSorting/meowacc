/**
 * Meme Mode Prompt Builder
 * Builds prompts for classic golden age meme transformations
 */

import { BasePromptBuilder } from './BasePromptBuilder';
import { StyleFactory } from '../styles/factory';
import { MEME_ARTSTYLE } from '../styles/meme';

export class MemeModePromptBuilder extends BasePromptBuilder {
  build(): string {
    this.addHeader();
    this.addTransformationSection();
    this.addMemeArtstyleSection();
    this.addContentSection();
    this.addMemeTextSection();
    this.addOutputSection();
    return this.combineSections();
  }

  private addHeader(): void {
    this.addSection(`Transform this image into a classic golden age era meme (2000s-2010s) with anime cat girl transformation, using iconic meme templates and artstyle.

═══════════════════════════════════════════════════════════════
MEME MODE TRANSFORMATION - CLASSIC GOLDEN AGE MEME STYLE
═══════════════════════════════════════════════════════════════`);
  }

  private addTransformationSection(): void {
    const transformation = StyleFactory.getTransformation('meme');
    this.addSection(transformation);
  }

  private addMemeArtstyleSection(): void {
    this.addSection(MEME_ARTSTYLE);
  }

  private addContentSection(): void {
    this.addSection(`CONTENT REQUIREMENTS:
• Maintain original content meaning and context
• Add #MEOWACC hashtag if appropriate (subtle, not interfering with meme text)
• Create engaging, shareable meme format
• High quality, professional appearance
• Optimized for social media sharing (square or 4:3 aspect ratio)`);
  }

  private addMemeTextSection(): void {
    this.addSection(`MEME TEXT GENERATION (IF APPLICABLE):
• Generate appropriate meme text based on image content:
  - Top text: Setup or context (if needed)
  - Bottom text: Punchline or main message (if needed)
  - Keep text short, punchy, and meme-worthy
  - Use classic meme language and humor style
  - Text should enhance the image, not distract from it`);
  }

  private addOutputSection(): void {
    this.addSection(`OUTPUT REQUIREMENTS:
• Professional-grade classic golden age meme
• Anime cat girl transformation with kawaii aesthetic
• Classic meme artstyle (2000s-2010s era)
• Bold, readable Impact font text with proper styling
• High contrast, vibrant colors
• Simple, clear composition
• #MEOWACC hashtag integrated naturally if applicable
• Ready for viral sharing on social media platforms
• Authentic classic meme aesthetic with modern anime cat girl twist`);
  }
}

