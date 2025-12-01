/**
 * Infographic Mode Detection Utility
 * Intelligently detects when infographic mode would be optimal
 */

export interface InfographicRecommendation {
  shouldUseInfographic: boolean;
  confidence: 'high' | 'medium' | 'low';
  recommendedVariant: 'kawaii' | 'nekomimi' | 'y2k-sparkle';
  reasons: string[];
}

const INFOGRAPHIC_INDICATORS = [
  'infographic',
  'chart',
  'graph',
  'diagram',
  'data visualization',
  'statistics',
  'comparison',
  'timeline',
  'flowchart',
  'process',
  'step by step',
  'guide',
  'tutorial',
  'how to',
  'educational',
  'presentation',
  'slide',
  'poster',
  'flyer',
  'banner',
  'advertisement',
  'marketing',
  'multiple elements',
  'layout',
  'design',
  'composition',
  'structured',
  'organized',
] as const;

const KAWAII_INDICATORS = [
  'cute',
  'kawaii',
  'soft',
  'gentle',
  'pastel',
  'sweet',
  'adorable',
] as const;

const NEKOMIMI_INDICATORS = [
  'cat',
  'nekomimi',
  'animal',
  'character',
  'mascot',
  'personification',
] as const;

const Y2K_SPARKLE_INDICATORS = [
  'sparkle',
  'glitter',
  'shiny',
  'holographic',
  'iridescent',
  'vibrant',
  'bold',
  'eye-catching',
  'attention-grabbing',
  'promotional',
] as const;

/**
 * Analyzes content to determine if infographic mode is recommended
 */
export const analyzeForInfographic = (
  logContent?: string,
  prompt?: string,
  imageDescription?: string
): InfographicRecommendation => {
  const reasons: string[] = [];
  let infographicScore = 0;
  let kawaiiScore = 0;
  let nekomimiScore = 0;
  let y2kSparkleScore = 0;

  const combinedText = [
    logContent || '',
    prompt || '',
    imageDescription || '',
  ].join(' ').toLowerCase();

  // Check for infographic indicators
  INFOGRAPHIC_INDICATORS.forEach(indicator => {
    if (combinedText.includes(indicator)) {
      infographicScore += 2;
      reasons.push(`Detected ${indicator} content`);
    }
  });

  // Check for structured content patterns
  const hasMultipleSections = /(section|part|step|item|element|component)/i.test(combinedText);
  const hasNumbers = /\d+/.test(combinedText);
  const hasLists = /(list|bullet|numbered|ordered)/i.test(combinedText);
  
  if (hasMultipleSections) {
    infographicScore += 3;
    reasons.push('Content has multiple sections');
  }
  if (hasNumbers && hasLists) {
    infographicScore += 2;
    reasons.push('Content contains structured data');
  }

  // Check for educational/informational content
  const educationalKeywords = ['explain', 'show', 'demonstrate', 'illustrate', 'teach', 'learn'];
  const hasEducational = educationalKeywords.some(keyword => combinedText.includes(keyword));
  if (hasEducational) {
    infographicScore += 2;
    reasons.push('Educational content detected');
  }

  // Variant scoring
  KAWAII_INDICATORS.forEach(indicator => {
    if (combinedText.includes(indicator)) {
      kawaiiScore += 2;
    }
  });

  NEKOMIMI_INDICATORS.forEach(indicator => {
    if (combinedText.includes(indicator)) {
      nekomimiScore += 2;
    }
  });

  Y2K_SPARKLE_INDICATORS.forEach(indicator => {
    if (combinedText.includes(indicator)) {
      y2kSparkleScore += 2;
    }
  });

  // Determine recommended variant
  let recommendedVariant: 'kawaii' | 'nekomimi' | 'y2k-sparkle' = 'kawaii';
  const maxVariantScore = Math.max(kawaiiScore, nekomimiScore, y2kSparkleScore);
  
  if (y2kSparkleScore === maxVariantScore && y2kSparkleScore > 0) {
    recommendedVariant = 'y2k-sparkle';
    reasons.push('Y2K sparkle aesthetic recommended');
  } else if (nekomimiScore === maxVariantScore && nekomimiScore > 0) {
    recommendedVariant = 'nekomimi';
    reasons.push('Nekomimi style recommended');
  } else {
    recommendedVariant = 'kawaii';
    if (kawaiiScore > 0) {
      reasons.push('Kawaii style recommended');
    }
  }

  // Determine confidence
  let confidence: 'high' | 'medium' | 'low' = 'low';
  if (infographicScore >= 8) {
    confidence = 'high';
  } else if (infographicScore >= 4) {
    confidence = 'medium';
  }

  const shouldUseInfographic = infographicScore >= 4;

  return {
    shouldUseInfographic,
    confidence,
    recommendedVariant,
    reasons: reasons.length > 0 ? reasons : ['Viral Influencer mode recommended'],
  };
};

/**
 * Detects if image content suggests infographic mode
 */
export const detectInfographicFromImageAnalysis = (analysisText: string): InfographicRecommendation => {
  return analyzeForInfographic(analysisText);
};

