/**
 * Advanced Manga Panel Analyzer
 * Deep content analysis for optimal hands-free manga panel creation
 */

import { MangaPanelConfig } from '../components/MangaPanelConfig';

export interface PanelAnalysis {
  recommendedConfig: Partial<MangaPanelConfig>;
  confidence: number;
  reasoning: string[];
  alternativeConfigs?: Array<{
    config: Partial<MangaPanelConfig>;
    confidence: number;
    useCase: string;
  }>;
}

/**
 * Performs deep analysis for optimal manga panel configuration
 */
export const analyzeForMangaPanel = (
  logContent?: string,
  prompt?: string,
  imageDescription?: string
): PanelAnalysis => {
  const combinedText = [
    logContent || '',
    prompt || '',
    imageDescription || '',
  ].join(' ').toLowerCase();

  const reasoning: string[] = [];
  let confidence = 0.5;

  // Detect manga/comic-specific indicators
  const mangaIndicators = [
    'manga', 'comic', 'panel', 'strip', 'page', 'chapter',
    'chibi', 'kawaii', 'anime', 'moe', 'nekomimi',
    'story', 'narrative', 'tale', 'adventure',
  ];

  const hasMangaContext = mangaIndicators.some(indicator => combinedText.includes(indicator));
  if (hasMangaContext) {
    confidence += 0.2;
    reasoning.push('Manga/comic context detected');
  }

  // Advanced panel count detection
  let panelCount = 1;
  const panelCountReasons: string[] = [];

  // Explicit panel count mentions
  const explicitPanelMention = combinedText.match(/(\d+)\s*(panel|strip|page)/i);
  if (explicitPanelMention) {
    panelCount = Math.min(6, Math.max(1, parseInt(explicitPanelMention[1])));
    panelCountReasons.push(`Explicit panel count: ${panelCount}`);
    confidence += 0.15;
  }

  // Sequence detection
  const sequencePatterns = [
    /(step\s*\d+|stage\s*\d+|phase\s*\d+)/gi,
    /(first|second|third|fourth|fifth|sixth)/gi,
    /(\d+\.\s*[a-z])/gi, // Numbered list items
  ];

  let maxSequenceLength = 0;
  sequencePatterns.forEach(pattern => {
    const matches = combinedText.match(pattern) || [];
    maxSequenceLength = Math.max(maxSequenceLength, matches.length);
  });

  if (maxSequenceLength > 0 && !explicitPanelMention) {
    panelCount = Math.min(6, Math.max(2, maxSequenceLength + 1));
    panelCountReasons.push(`Sequence detected: ${maxSequenceLength} steps`);
    confidence += 0.1;
  }

  // Timeline/story progression
  const timelineIndicators = [
    'timeline', 'chronological', 'history', 'evolution',
    'progress', 'journey', 'beginning', 'middle', 'end',
    'start', 'finish', 'conclusion',
  ];

  const hasTimeline = timelineIndicators.some(indicator => combinedText.includes(indicator));
  if (hasTimeline && !explicitPanelMention && maxSequenceLength === 0) {
    panelCount = 3; // Beginning, middle, end
    panelCountReasons.push('Timeline progression detected');
    confidence += 0.1;
  }

  // Comparison detection
  const hasComparison = /(vs|versus|compare|comparison|difference|before|after|then|now|old|new)/i.test(combinedText);
  if (hasComparison && !explicitPanelMention) {
    panelCount = 2;
    panelCountReasons.push('Comparison detected');
    confidence += 0.1;
  }

  // Multiple subjects/scenes
  const multipleSubjects = /(multiple|several|many|various|different|group|people|characters|scenes)/i.test(combinedText);
  if (multipleSubjects && !explicitPanelMention && panelCount === 1) {
    panelCount = Math.min(4, Math.max(2, (combinedText.match(/(and|with|plus)/gi) || []).length + 1));
    panelCountReasons.push('Multiple subjects detected');
    confidence += 0.05;
  }

  reasoning.push(...panelCountReasons);

  // Layout detection
  let layout: MangaPanelConfig['layout'] = 'single';
  const layoutReasons: string[] = [];

  if (panelCount === 1) {
    layout = 'single';
    layoutReasons.push('Single panel for focused moment');
  } else if (hasTimeline || maxSequenceLength > 0) {
    layout = 'vertical-strip';
    layoutReasons.push('Vertical strip for sequential storytelling');
    confidence += 0.1;
  } else if (hasComparison) {
    layout = 'grid';
    layoutReasons.push('Grid layout for comparison');
    confidence += 0.1;
  } else if (panelCount <= 4 && multipleSubjects) {
    layout = 'grid';
    layoutReasons.push('Grid layout for multiple subjects');
  } else {
    layout = 'dynamic';
    layoutReasons.push('Dynamic layout for varied content');
  }

  reasoning.push(...layoutReasons);

  // Composition detection with scoring
  const emotionKeywords = ['emotion', 'feeling', 'expression', 'face', 'close', 'reaction', 'smile', 'sad', 'happy', 'angry', 'surprised', 'excited'];
  const actionKeywords = ['action', 'movement', 'running', 'jumping', 'fighting', 'moving', 'dynamic', 'speed', 'fast', 'quick'];
  const sceneKeywords = ['scene', 'background', 'setting', 'environment', 'location', 'place', 'world', 'landscape', 'view'];

  const emotionScore = emotionKeywords.reduce((score, keyword) => 
    score + (combinedText.match(new RegExp(keyword, 'gi')) || []).length, 0
  );
  const actionScore = actionKeywords.reduce((score, keyword) => 
    score + (combinedText.match(new RegExp(keyword, 'gi')) || []).length, 0
  );
  const sceneScore = sceneKeywords.reduce((score, keyword) => 
    score + (combinedText.match(new RegExp(keyword, 'gi')) || []).length, 0
  );

  let composition: MangaPanelConfig['composition'] = 'mixed';
  const compositionReasons: string[] = [];

  if (emotionScore > actionScore && emotionScore > sceneScore && emotionScore > 2) {
    composition = 'close-up';
    compositionReasons.push('Emotional content - close-up recommended');
    confidence += 0.1;
  } else if (actionScore > sceneScore && actionScore > 1) {
    composition = 'medium';
    compositionReasons.push('Action content - medium shot recommended');
    confidence += 0.1;
  } else if (sceneScore > 2) {
    composition = 'wide';
    compositionReasons.push('Scene/environment focus - wide shot recommended');
    confidence += 0.1;
  } else {
    composition = 'mixed';
    compositionReasons.push('Mixed composition for varied content');
  }

  reasoning.push(...compositionReasons);

  // Visual effects detection
  const hasDialogue = /(text|speech|dialogue|talking|saying|words|quote|said|says|speaks|conversation)/i.test(combinedText);
  const hasStrongAction = actionScore > 1 || /(speed|fast|quick|dynamic|movement|running|jumping|fighting|battle)/i.test(combinedText);
  const hasMood = /(mood|atmosphere|feeling|emotion|dramatic|dark|light|shadow|tone|mysterious|sad|happy)/i.test(combinedText);

  const speechBubbles = hasDialogue;
  const actionLines = hasStrongAction;
  const screenTones = hasMood || emotionScore > 2;

  if (hasDialogue) {
    reasoning.push('Dialogue detected - speech bubbles enabled');
    confidence += 0.05;
  }
  if (hasStrongAction) {
    reasoning.push('Action detected - action lines enabled');
    confidence += 0.05;
  }
  if (hasMood) {
    reasoning.push('Mood/atmosphere detected - screen tones enabled');
    confidence += 0.05;
  }

  // Generate alternative configurations
  const alternativeConfigs: PanelAnalysis['alternativeConfigs'] = [];

  // Alternative 1: More panels if sequence detected
  if (maxSequenceLength > 0 && panelCount < maxSequenceLength + 2) {
    alternativeConfigs.push({
      config: {
        panelCount: Math.min(6, maxSequenceLength + 2),
        layout: 'vertical-strip',
        composition: 'mixed',
      },
      confidence: 0.6,
      useCase: 'Extended sequence storytelling',
    });
  }

  // Alternative 2: Single panel if content is focused
  const hasSequenceAlt = maxSequenceLength > 0;
  const hasComparisonAlt = /(vs|versus|compare|comparison|difference|before|after|then|now|old|new)/i.test(combinedText);
  const multipleSubjectsAlt = /(multiple|several|many|various|different|group|people|characters|scenes)/i.test(combinedText);
  
  if (panelCount > 1 && !hasSequenceAlt && !hasComparisonAlt && !multipleSubjectsAlt) {
    alternativeConfigs.push({
      config: {
        panelCount: 1,
        layout: 'single',
        composition: emotionScore > actionScore ? 'close-up' : 'medium',
      },
      confidence: 0.7,
      useCase: 'Focused single moment',
    });
  }

  return {
    recommendedConfig: {
      panelCount,
      layout,
      composition,
      speechBubbles,
      actionLines,
      screenTones,
    },
    confidence: Math.min(1, confidence),
    reasoning,
    alternativeConfigs: alternativeConfigs.length > 0 ? alternativeConfigs : undefined,
  };
};

/**
 * Gets smart defaults for hands-free operation
 */
export const getSmartMangaPanelDefaults = (): MangaPanelConfig => {
  return {
    mode: 'automatic',
    panelCount: 1,
    layout: 'single',
    composition: 'mixed',
    speechBubbles: true, // Enable by default - versatile
    actionLines: false, // Only enable if action detected
    screenTones: false, // Only enable if mood detected
    variant: 'kawaii',
  };
};

