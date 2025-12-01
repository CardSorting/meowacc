/**
 * Content-Aware Meme Variant Selector
 * Analyzes content to intelligently select appropriate meme variants for automation
 */

import { MemeVariant } from '../types';
import { MEME_VARIANT_CATEGORIES, getMemeVariantCategory } from './variantRegistry';
import { MemeTemplateFactory } from '../styles/templates/factory';
import { getVarietyManager } from './varietyManager';

/**
 * Content analysis result for meme variant selection
 */
export interface ContentAnalysis {
  hasComparison: boolean;
  hasMultipleOptions: boolean;
  hasEmotionalContent: boolean;
  hasQuestion: boolean;
  hasAdvice: boolean;
  hasReaction: boolean;
  hasSuccess: boolean;
  hasFailure: boolean;
  hasPhilosophical: boolean;
  hasSocial: boolean;
  hasAwkward: boolean;
  hasConfession: boolean;
  hasChallenge: boolean;
  hasProcess: boolean;
  complexity: 'simple' | 'medium' | 'complex';
  suggestedCategory?: keyof typeof MEME_VARIANT_CATEGORIES;
  confidence: number; // 0.0 to 1.0 - how confident we are in the analysis
  contentLength: number; // Length of analyzed content
}

/**
 * Analyzes content to determine appropriate meme variant characteristics
 */
export function analyzeContentForMeme(
  logContent?: string,
  customPrompt?: string
): ContentAnalysis {
  const content = `${logContent || ''} ${customPrompt || ''}`.toLowerCase();
  
  // Check for comparison indicators
  const comparisonKeywords = [
    'vs', 'versus', 'compare', 'comparison', 'better', 'worse', 'instead',
    'rather than', 'prefer', 'choose', 'option', 'alternative', 'between'
  ];
  const hasComparison = comparisonKeywords.some(keyword => content.includes(keyword));
  
  // Check for multiple options/choices
  const optionsKeywords = [
    'button', 'choice', 'decision', 'pick', 'select', 'choose between',
    'two options', 'either', 'or', 'both'
  ];
  const hasMultipleOptions = optionsKeywords.some(keyword => content.includes(keyword));
  
  // Check for emotional content
  const emotionalKeywords = [
    'happy', 'sad', 'angry', 'excited', 'disappointed', 'surprised',
    'crying', 'laughing', 'feeling', 'emotion', 'mood'
  ];
  const hasEmotionalContent = emotionalKeywords.some(keyword => content.includes(keyword));
  
  // Check for questions
  const hasQuestion = /(\?|what|why|how|when|where|who|which|should|can|will|would|do|does|did|is|are|was|were)/.test(content);
  
  // Check for advice
  const adviceKeywords = [
    'advice', 'tip', 'suggestion', 'recommend', 'should', 'try', 'use',
    'help', 'guide', 'how to', 'way to'
  ];
  const hasAdvice = adviceKeywords.some(keyword => content.includes(keyword));
  
  // Check for reactions
  const reactionKeywords = [
    'react', 'response', 'reaction', 'when', 'then', 'after', 'result',
    'consequence', 'outcome', 'happens'
  ];
  const hasReaction = reactionKeywords.some(keyword => content.includes(keyword));
  
  // Check for success
  const successKeywords = [
    'success', 'win', 'victory', 'achievement', 'accomplish', 'complete',
    'done', 'finished', 'succeed', 'epic win'
  ];
  const hasSuccess = successKeywords.some(keyword => content.includes(keyword));
  
  // Check for failure
  const failureKeywords = [
    'fail', 'failure', 'error', 'mistake', 'wrong', 'bad luck', 'unlucky',
    'epic fail', 'disaster', 'problem'
  ];
  const hasFailure = failureKeywords.some(keyword => content.includes(keyword));
  
  // Check for philosophical content
  const philosophicalKeywords = [
    'philosophy', 'think', 'thought', 'deep', 'meaning', 'exist', 'life',
    'universe', 'reality', 'truth', 'wisdom', 'understand'
  ];
  const hasPhilosophical = philosophicalKeywords.some(keyword => content.includes(keyword));
  
  // Check for social content
  const socialKeywords = [
    'social', 'friend', 'people', 'relationship', 'interact', 'awkward',
    'party', 'meeting', 'conversation', 'talk', 'chat'
  ];
  const hasSocial = socialKeywords.some(keyword => content.includes(keyword));
  
  // Check for awkward situations
  const awkwardKeywords = [
    'awkward', 'uncomfortable', 'embarrassing', 'cringe', 'weird',
    'strange', 'unusual', 'odd', 'unexpected'
  ];
  const hasAwkward = awkwardKeywords.some(keyword => content.includes(keyword));
  
  // Check for confession
  const confessionKeywords = [
    'confess', 'admit', 'secret', 'truth', 'actually', 'really',
    'honestly', 'reveal', 'tell'
  ];
  const hasConfession = confessionKeywords.some(keyword => content.includes(keyword));
  
  // Check for challenge
  const challengeKeywords = [
    'challenge', 'dare', 'try', 'attempt', 'test', 'prove',
    'show', 'demonstrate', 'accomplish'
  ];
  const hasChallenge = challengeKeywords.some(keyword => content.includes(keyword));
  
  // Check for process/steps
  const processKeywords = [
    'step', 'process', 'method', 'way', 'how', 'procedure', 'sequence',
    'order', 'first', 'then', 'next', 'finally', 'stage', 'phase'
  ];
  const hasProcess = processKeywords.some(keyword => content.includes(keyword));
  
  // Determine complexity
  const wordCount = content.split(/\s+/).length;
  let complexity: 'simple' | 'medium' | 'complex' = 'simple';
  if (wordCount > 100) {
    complexity = 'complex';
  } else if (wordCount > 50) {
    complexity = 'medium';
  }

  // Calculate confidence based on content quality and keyword matches
  let confidence = 0.0;
  const keywordMatches = [
    hasComparison, hasMultipleOptions, hasEmotionalContent, hasQuestion,
    hasAdvice, hasReaction, hasSuccess, hasFailure, hasPhilosophical,
    hasSocial, hasAwkward, hasConfession, hasChallenge, hasProcess
  ].filter(Boolean).length;

  // Higher confidence with more keyword matches and longer content
  if (wordCount > 0) {
    confidence = Math.min(1.0, (keywordMatches / 14) * 0.7 + (Math.min(wordCount, 200) / 200) * 0.3);
  }

  // Boost confidence if we have strong category indicators
  if (hasComparison || hasMultipleOptions || hasProcess) {
    confidence = Math.min(1.0, confidence + 0.2);
  }
  
  // Suggest category based on analysis
  let suggestedCategory: keyof typeof MEME_VARIANT_CATEGORIES | undefined;
  if (hasComparison || hasMultipleOptions) {
    suggestedCategory = 'COMPARISON';
  } else if (hasProcess && complexity === 'complex') {
    suggestedCategory = 'MULTI_PANEL';
  } else if (hasMultipleOptions && hasQuestion) {
    suggestedCategory = 'INTERACTIVE';
  } else if (hasEmotionalContent || hasSocial || hasAwkward) {
    suggestedCategory = 'SINGLE_CHARACTER';
  } else if (hasQuestion || hasPhilosophical) {
    suggestedCategory = 'SINGLE_CHARACTER';
  } else {
    suggestedCategory = 'SINGLE_CHARACTER'; // Default to single character
  }
  
  return {
    hasComparison,
    hasMultipleOptions,
    hasEmotionalContent,
    hasQuestion,
    hasAdvice,
    hasReaction,
    hasSuccess,
    hasFailure,
    hasPhilosophical,
    hasSocial,
    hasAwkward,
    hasConfession,
    hasChallenge,
    hasProcess,
    complexity,
    suggestedCategory,
    confidence,
    contentLength: wordCount,
  };
}

/**
 * Gets weighted variants based on content analysis
 * Enhanced with variety management for better distribution
 */
export function getWeightedVariants(
  analysis: ContentAnalysis,
  applyVariety: boolean = true
): Array<{ variant: MemeVariant; weight: number }> {
  const allVariants = MemeTemplateFactory.getAvailableVariants().filter(
    v => v !== 'random' && v !== 'classic'
  ) as MemeVariant[];
  
  const varietyManager = getVarietyManager();
  const weighted: Array<{ variant: MemeVariant; weight: number }> = [];
  
  for (const variant of allVariants) {
    const category = getMemeVariantCategory(variant);
    let weight = 1.0; // Base weight
    
    // Apply content-aware boosts (scaled by confidence)
    const confidenceMultiplier = 0.5 + (analysis.confidence * 0.5); // 0.5x to 1.0x
    
    // Boost weight based on category match
    if (analysis.suggestedCategory && category === analysis.suggestedCategory) {
      weight *= 3.0 * confidenceMultiplier; // Strong boost for category match
    }
    
    // Content-specific boosts
    if (analysis.hasComparison && category === 'COMPARISON') {
      weight *= 2.5 * confidenceMultiplier;
    }
    
    if (analysis.hasMultipleOptions && category === 'INTERACTIVE') {
      weight *= 2.5 * confidenceMultiplier;
    }
    
    if (analysis.hasProcess && analysis.complexity === 'complex' && category === 'MULTI_PANEL') {
      weight *= 2.5 * confidenceMultiplier;
    }
    
    // Specific variant matching based on content
    if (analysis.hasSuccess && (variant === 'success-kid' || variant === 'epic-win' || variant === 'like-a-boss')) {
      weight *= 4.0 * confidenceMultiplier;
    }
    
    if (analysis.hasFailure && (variant === 'bad-luck-brian' || variant === 'epic-fail' || variant === 'disaster-girl')) {
      weight *= 4.0 * confidenceMultiplier;
    }
    
    if (analysis.hasAdvice && (variant === 'actual-advice-mallard' || variant === 'advice-dog')) {
      weight *= 4.0 * confidenceMultiplier;
    }
    
    if (analysis.hasConfession && variant === 'confession-bear') {
      weight *= 4.0 * confidenceMultiplier;
    }
    
    if (analysis.hasChallenge && variant === 'challenge-accepted') {
      weight *= 4.0 * confidenceMultiplier;
    }
    
    if (analysis.hasPhilosophical && (variant === 'philosoraptor' || variant === 'fry-squinting' || variant === '10-guy')) {
      weight *= 3.5 * confidenceMultiplier;
    }
    
    if (analysis.hasAwkward && (variant === 'socially-awkward-penguin' || variant === 'awkward-moment-seal')) {
      weight *= 3.5 * confidenceMultiplier;
    }
    
    if (analysis.hasSocial && (variant === 'socially-awkward-penguin' || variant === 'socially-awesome-penguin')) {
      weight *= 3.0 * confidenceMultiplier;
    }
    
    if (analysis.hasQuestion && (variant === 'not-sure-if' || variant === 'fry-squinting' || variant === 'is-this-a-pigeon')) {
      weight *= 3.0 * confidenceMultiplier;
    }
    
    if (analysis.hasReaction && (variant === 'surprised-pikachu' || variant === 'disappointed-black-guy' || variant === 'excited-minions')) {
      weight *= 3.0 * confidenceMultiplier;
    }
    
    // Apply variety management (penalties and boosts)
    if (applyVariety) {
      const varietyPenalty = varietyManager.calculateVarietyPenalty(variant);
      const varietyBoost = varietyManager.calculateVarietyBoost(variant);
      
      // Apply penalty (reduces weight)
      weight = Math.max(0.1, weight * (1.0 - varietyPenalty * 0.3));
      
      // Apply boost (increases weight)
      weight *= (1.0 + varietyBoost * 0.2);
    }
    
    // Ensure minimum weight for all variants (maintains randomness)
    weight = Math.max(0.1, weight);
    
    weighted.push({ variant, weight });
  }
  
  return weighted;
}

/**
 * Selects a random variant using weighted probabilities based on content
 * Enhanced with variety management and confidence-based selection
 */
export function selectContentAwareVariant(
  logContent?: string,
  customPrompt?: string,
  minConfidence: number = 0.2
): MemeVariant {
  const analysis = analyzeContentForMeme(logContent, customPrompt);
  const varietyManager = getVarietyManager();
  
  // If confidence is too low, fall back to pure random with variety management
  if (analysis.confidence < minConfidence) {
    return selectPureRandomVariantWithVariety();
  }
  
  const weightedVariants = getWeightedVariants(analysis, true);
  
  // Calculate total weight
  const totalWeight = weightedVariants.reduce((sum, item) => sum + item.weight, 0);
  
  // Select random value
  let random = Math.random() * totalWeight;
  
  // Find variant based on weighted random
  let selectedVariant: MemeVariant | null = null;
  for (const { variant, weight } of weightedVariants) {
    random -= weight;
    if (random <= 0) {
      selectedVariant = variant;
      break;
    }
  }
  
  // Fallback to last variant (shouldn't happen)
  if (!selectedVariant) {
    selectedVariant = weightedVariants[weightedVariants.length - 1]?.variant || 
                      MemeTemplateFactory.getRandomVariant();
  }
  
  // Record usage for variety tracking
  varietyManager.recordUsage(selectedVariant);
  
  return selectedVariant;
}

/**
 * Selects a variant with pure randomness (for complete automation)
 * Enhanced with variety management to prevent repetition
 */
export function selectPureRandomVariant(applyVariety: boolean = true): MemeVariant {
  const varietyManager = getVarietyManager();
  const allVariants = MemeTemplateFactory.getAvailableVariants().filter(
    v => v !== 'random' && v !== 'classic'
  ) as MemeVariant[];
  
  if (!applyVariety || varietyManager.getHistorySize() === 0) {
    // First selection or variety disabled - pure random
    const variant = MemeTemplateFactory.getRandomVariant();
    varietyManager.recordUsage(variant);
    return variant;
  }
  
  // Apply variety management - avoid recent variants
  const recentVariants = varietyManager.getRecentVariants();
  const availableVariants = allVariants.filter(v => !recentVariants.has(v));
  
  // If we've used all variants recently, allow any variant but prefer less-used ones
  const candidates = availableVariants.length > 0 ? availableVariants : allVariants;
  
  // Weight by variety boost (prefer less-used variants)
  const weighted: Array<{ variant: MemeVariant; weight: number }> = [];
  for (const variant of candidates) {
    const boost = varietyManager.calculateVarietyBoost(variant);
    const penalty = varietyManager.calculateVarietyPenalty(variant);
    let weight = 1.0 + boost - (penalty * 0.5);
    weight = Math.max(0.1, weight);
    weighted.push({ variant, weight });
  }
  
  const totalWeight = weighted.reduce((sum, item) => sum + item.weight, 0);
  let random = Math.random() * totalWeight;
  
  let selectedVariant: MemeVariant = candidates[0]!;
  for (const { variant, weight } of weighted) {
    random -= weight;
    if (random <= 0) {
      selectedVariant = variant;
      break;
    }
  }
  
  varietyManager.recordUsage(selectedVariant);
  return selectedVariant;
}

/**
 * Selects a pure random variant with variety management
 */
export function selectPureRandomVariantWithVariety(): MemeVariant {
  return selectPureRandomVariant(true);
}

/**
 * Selects a variant with smart randomness (content-aware with fallback to pure random)
 * Enhanced with confidence-based fallback and variety management
 */
export function selectSmartRandomVariant(
  logContent?: string,
  customPrompt?: string,
  useContentAware: boolean = true,
  minConfidence: number = 0.15
): MemeVariant {
  // If no content or content-aware disabled, use pure random with variety
  if (!useContentAware || (!logContent && !customPrompt)) {
    return selectPureRandomVariant(true);
  }
  
  // Use content-aware selection with confidence threshold
  return selectContentAwareVariant(logContent, customPrompt, minConfidence);
}

/**
 * Gets multiple random variants for batch processing
 * Ensures variety by avoiding duplicates and using variety management
 */
export function selectMultipleRandomVariants(
  count: number,
  logContent?: string,
  customPrompt?: string,
  useContentAware: boolean = true
): MemeVariant[] {
  const variants: MemeVariant[] = [];
  const used = new Set<MemeVariant>();
  const varietyManager = getVarietyManager();
  
  for (let i = 0; i < count; i++) {
    let variant: MemeVariant;
    let attempts = 0;
    const maxAttempts = 100; // Prevent infinite loops
    
    do {
      // For batch processing, prefer variants not in current batch
      const recentInBatch = varietyManager.getRecentVariants(Math.min(count, 10));
      const allRecent = varietyManager.getRecentVariants();
      
      variant = selectSmartRandomVariant(logContent, customPrompt, useContentAware);
      
      // Strongly avoid variants already in this batch
      if (used.has(variant)) {
        attempts++;
        continue;
      }
      
      // Prefer variants not recently used (but allow if needed)
      if (recentInBatch.has(variant) && attempts < 20) {
        attempts++;
        continue;
      }
      
      break;
    } while (attempts < maxAttempts);
    
    variants.push(variant);
    used.add(variant);
    varietyManager.recordUsage(variant);
  }
  
  return variants;
}

/**
 * Gets a random variant with category preference
 * Useful for ensuring variety across different meme categories
 * Enhanced with category rotation and variety management
 */
export function selectRandomVariantByCategory(
  preferredCategory?: keyof typeof MEME_VARIANT_CATEGORIES,
  logContent?: string,
  customPrompt?: string
): MemeVariant {
  const varietyManager = getVarietyManager();
  
  if (preferredCategory) {
    const categoryVariants = MEME_VARIANT_CATEGORIES[preferredCategory] as readonly MemeVariant[];
    if (categoryVariants && categoryVariants.length > 0) {
      // Apply variety management within category
      const recentVariants = varietyManager.getRecentVariants();
      const availableInCategory = categoryVariants.filter(v => !recentVariants.has(v));
      
      // Prefer variants not recently used, but allow any if needed
      const candidates = availableInCategory.length > 0 ? availableInCategory : categoryVariants;
      
      // Weight by variety
      const weighted: Array<{ variant: MemeVariant; weight: number }> = [];
      for (const variant of candidates) {
        const boost = varietyManager.calculateVarietyBoost(variant);
        const penalty = varietyManager.calculateVarietyPenalty(variant);
        let weight = 1.0 + boost - (penalty * 0.5);
        weight = Math.max(0.1, weight);
        weighted.push({ variant, weight });
      }
      
      const totalWeight = weighted.reduce((sum, item) => sum + item.weight, 0);
      let random = Math.random() * totalWeight;
      
      let selectedVariant: MemeVariant = candidates[0]!;
      for (const { variant, weight } of weighted) {
        random -= weight;
        if (random <= 0) {
          selectedVariant = variant;
          break;
        }
      }
      
      varietyManager.recordUsage(selectedVariant);
      return selectedVariant;
    }
  }
  
  // Fallback to smart random selection
  return selectSmartRandomVariant(logContent, customPrompt, true);
}

/**
 * Selects a variant with category rotation
 * Ensures different categories are represented over time
 */
export function selectVariantWithCategoryRotation(
  logContent?: string,
  customPrompt?: string
): MemeVariant {
  const varietyManager = getVarietyManager();
  const recentCategories = varietyManager.getRecentCategories(5);
  const allCategories = Object.keys(MEME_VARIANT_CATEGORIES) as Array<keyof typeof MEME_VARIANT_CATEGORIES>;
  
  // Prefer categories not recently used
  const availableCategories = allCategories.filter(cat => !recentCategories.has(cat));
  const targetCategory = availableCategories.length > 0 
    ? availableCategories[Math.floor(Math.random() * availableCategories.length)]!
    : allCategories[Math.floor(Math.random() * allCategories.length)]!;
  
  return selectRandomVariantByCategory(targetCategory, logContent, customPrompt);
}

/**
 * Adaptive selection mode
 * Intelligently balances content-aware selection with variety needs
 * Uses content analysis when confident, falls back to variety-focused selection when not
 */
export function selectAdaptiveVariant(
  logContent?: string,
  customPrompt?: string,
  varietyWeight: number = 0.3 // 0.0 = pure content-aware, 1.0 = pure variety
): MemeVariant {
  const varietyManager = getVarietyManager();
  
  // If no content, use pure variety-focused selection
  if (!logContent && !customPrompt) {
    return selectPureRandomVariant(true);
  }
  
  // Analyze content
  const analysis = analyzeContentForMeme(logContent, customPrompt);
  
  // Calculate selection strategy based on confidence and variety needs
  const confidence = analysis.confidence;
  const historySize = varietyManager.getHistorySize();
  const stats = varietyManager.getDistributionStats();
  
  // If confidence is low or we need more variety, increase variety weight
  let effectiveVarietyWeight = varietyWeight;
  
  if (confidence < 0.3) {
    // Low confidence - favor variety
    effectiveVarietyWeight = Math.min(1.0, varietyWeight + 0.4);
  }
  
  if (historySize > 20 && stats.uniqueVariants / stats.totalSelections < 0.5) {
    // Low variety - need more exploration
    effectiveVarietyWeight = Math.min(1.0, varietyWeight + 0.3);
  }
  
  // Blend content-aware and variety-focused selection
  if (effectiveVarietyWeight > 0.7) {
    // Mostly variety-focused
    return selectPureRandomVariant(true);
  } else if (effectiveVarietyWeight < 0.3) {
    // Mostly content-aware
    return selectContentAwareVariant(logContent, customPrompt, 0.15);
  } else {
    // Balanced approach - use content-aware but with strong variety management
    const weightedVariants = getWeightedVariants(analysis, true);
    
    // Apply additional variety boost
    const finalWeighted = weightedVariants.map(({ variant, weight }) => {
      const varietyBoost = varietyManager.calculateVarietyBoost(variant);
      const varietyPenalty = varietyManager.calculateVarietyPenalty(variant);
      const adjustedWeight = weight * (1.0 + varietyBoost * effectiveVarietyWeight) * 
                            (1.0 - varietyPenalty * effectiveVarietyWeight * 0.3);
      return { variant, weight: Math.max(0.1, adjustedWeight) };
    });
    
    const totalWeight = finalWeighted.reduce((sum, item) => sum + item.weight, 0);
    let random = Math.random() * totalWeight;
    
    let selectedVariant: MemeVariant = finalWeighted[0]!.variant;
    for (const { variant, weight } of finalWeighted) {
      random -= weight;
      if (random <= 0) {
        selectedVariant = variant;
        break;
      }
    }
    
    varietyManager.recordUsage(selectedVariant);
    return selectedVariant;
  }
}

