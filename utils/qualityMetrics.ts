/**
 * Quality Metrics and Validation System
 * Provides real-time quality assessment and recommendations
 */

export interface QualityMetrics {
  overallScore: number; // 0-100
  dimensions: {
    layout: number;
    visual: number;
    content: number;
    engagement: number;
    technical: number;
  };
  recommendations: string[];
  warnings: string[];
}

export interface ValidationResult {
  isValid: boolean;
  issues: string[];
  suggestions: string[];
}

/**
 * Validates infographic configuration before generation
 */
export const validateInfographicConfig = (
  mode: 'standard' | 'infographic',
  variant?: 'kawaii' | 'nekomimi' | 'y2k-sparkle',
  hasPreview?: boolean,
  logContent?: string
): ValidationResult => {
  const issues: string[] = [];
  const suggestions: string[] = [];

  if (mode === 'infographic') {
    if (!hasPreview) {
      issues.push('No image uploaded - infographic mode requires source image');
    }

    if (!logContent || logContent.trim().length === 0) {
      suggestions.push('Run analysis first for optimal infographic layout detection');
    }

    if (!variant) {
      issues.push('Variant not selected');
    }
  }

  return {
    isValid: issues.length === 0,
    issues,
    suggestions,
  };
};

/**
 * Calculates quality metrics based on configuration and content
 */
export const calculateQualityMetrics = (
  mode: 'standard' | 'infographic',
  variant?: 'kawaii' | 'nekomimi' | 'y2k-sparkle',
  layoutAnalysis?: any,
  hasPreview?: boolean,
  logContent?: string
): QualityMetrics => {
  const recommendations: string[] = [];
  const warnings: string[] = [];

  let layoutScore = 50;
  let visualScore = 50;
  let contentScore = 50;
  let engagementScore = 50;
  let technicalScore = 75;

  // Layout scoring
  if (mode === 'infographic') {
    if (layoutAnalysis) {
      layoutScore = Math.min(100, 50 + (layoutAnalysis.confidence * 50));
      if (layoutAnalysis.confidence > 0.7) {
        recommendations.push('High confidence layout detection - optimal configuration');
      } else if (layoutAnalysis.confidence < 0.4) {
        warnings.push('Low confidence layout detection - consider manual adjustments');
      }
    } else {
      warnings.push('No layout analysis available - run analysis for better results');
      layoutScore = 40;
    }

    // Variant-specific scoring
    if (variant === 'y2k-sparkle') {
      visualScore = 90;
      engagementScore = 95;
      recommendations.push('Y2K Sparkle variant optimized for maximum engagement');
    } else if (variant === 'nekomimi') {
      visualScore = 85;
      engagementScore = 85;
    } else if (variant === 'kawaii') {
      visualScore = 80;
      engagementScore = 80;
    }
  }

  // Content scoring
  if (logContent && logContent.trim().length > 100) {
    contentScore = 85;
    recommendations.push('Rich content analysis detected - high quality expected');
  } else if (logContent && logContent.trim().length > 0) {
    contentScore = 65;
  } else {
    contentScore = 40;
    warnings.push('Limited content analysis - results may vary');
  }

  // Technical scoring
  if (hasPreview) {
    technicalScore = 90;
  } else {
    technicalScore = 30;
    warnings.push('No preview image - cannot generate');
  }

  // Engagement optimization
  if (mode === 'infographic' && layoutAnalysis) {
    if (layoutAnalysis.detectedElements.charts || layoutAnalysis.detectedElements.graphs) {
      engagementScore += 10;
      recommendations.push('Data visualization detected - high shareability potential');
    }
    if (layoutAnalysis.detectedElements.numbers > 5) {
      engagementScore += 5;
    }
  }

  // Calculate overall score
  const overallScore = Math.round(
    (layoutScore * 0.25 +
     visualScore * 0.20 +
     contentScore * 0.20 +
     engagementScore * 0.20 +
     technicalScore * 0.15)
  );

  // Add overall recommendations
  if (overallScore >= 85) {
    recommendations.push('Excellent configuration - world-class results expected');
  } else if (overallScore >= 70) {
    recommendations.push('Good configuration - high quality results expected');
  } else if (overallScore < 60) {
    warnings.push('Configuration may need optimization for best results');
  }

  return {
    overallScore,
    dimensions: {
      layout: layoutScore,
      visual: visualScore,
      content: contentScore,
      engagement: engagementScore,
      technical: technicalScore,
    },
    recommendations,
    warnings,
  };
};

/**
 * Gets quality badge color based on score
 */
export const getQualityBadgeColor = (score: number): string => {
  if (score >= 85) return 'text-green-600';
  if (score >= 70) return 'text-blue-600';
  if (score >= 60) return 'text-yellow-600';
  return 'text-red-600';
};

/**
 * Gets quality badge text based on score
 */
export const getQualityBadgeText = (score: number): string => {
  if (score >= 85) return 'Excellent';
  if (score >= 70) return 'Good';
  if (score >= 60) return 'Fair';
  return 'Needs Improvement';
};

