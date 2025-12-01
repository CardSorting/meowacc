import React, { useState, useEffect } from 'react';
import { playClick } from '../services/audio';
import { InfographicVariant } from './ModeSelector';
import { analyzeForMangaPanel } from '../utils/mangaPanelAnalyzer';

export interface MangaPanelConfig {
  mode: 'automatic' | 'manual';
  panelCount: number;
  layout: 'single' | 'vertical-strip' | 'grid' | 'dynamic';
  composition: 'close-up' | 'medium' | 'wide' | 'mixed';
  speechBubbles: boolean;
  actionLines: boolean;
  screenTones: boolean;
  variant: InfographicVariant;
}

interface MangaPanelConfigProps {
  config: MangaPanelConfig;
  onConfigChange: (config: MangaPanelConfig) => void;
  preview?: string | null;
  logContent?: string;
  prompt?: string;
  variant?: InfographicVariant;
  onVariantChange?: (variant: InfographicVariant) => void;
  t: any;
}

export const MangaPanelConfig: React.FC<MangaPanelConfigProps> = ({
  config,
  onConfigChange,
  preview,
  logContent,
  prompt,
  variant,
  onVariantChange,
  t,
}) => {
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Sync variant from parent if provided
  useEffect(() => {
    if (variant && variant !== config.variant) {
      onConfigChange({ ...config, variant });
    }
  }, [variant]);

  // Enhanced auto-detection with deep analysis (hands-free operation)
  useEffect(() => {
    if (config.mode === 'automatic') {
      // Use advanced analyzer for better detection
      if (logContent || prompt) {
        const analysis = analyzeForMangaPanel(logContent, prompt);
        
        if (analysis.confidence >= 0.6) {
          // Auto-apply high-confidence configurations
          onConfigChange({
            ...config,
            ...analysis.recommendedConfig,
            variant: variant || config.variant,
          });
        } else if (analysis.recommendedConfig) {
          // Still apply medium-confidence, but user can override
          onConfigChange({
            ...config,
            ...analysis.recommendedConfig,
            variant: variant || config.variant,
          });
        }
      } else if (preview) {
        // Use smart defaults when no content analysis available
        const smartDefaults = getSmartDefaults(preview);
        if (smartDefaults) {
          onConfigChange({ ...config, ...smartDefaults, variant: variant || config.variant });
        }
      }
    }
  }, [logContent, preview, config.mode, variant, prompt]);

  // Auto-progress through steps in automatic mode
  useEffect(() => {
    if (config.mode === 'automatic') {
      if (preview && logContent && logContent.length > 50) {
        setCurrentStep(3); // Ready to generate
      } else if (preview) {
        setCurrentStep(2); // Configuring
      } else {
        setCurrentStep(1); // Upload needed
      }
    }
  }, [preview, logContent, config.mode]);

  // Update step based on mode and configuration
  useEffect(() => {
    if (config.mode === 'automatic') {
      if (logContent && logContent.length > 100) {
        setCurrentStep(3);
      } else if (logContent) {
        setCurrentStep(2);
      } else {
        setCurrentStep(1);
      }
    } else {
      // Manual mode steps
      if (config.panelCount > 0 && config.layout && config.composition) {
        setCurrentStep(3);
      } else if (config.panelCount > 0) {
        setCurrentStep(2);
      } else {
        setCurrentStep(1);
      }
    }
  }, [config, logContent]);

  const handleConfigChange = (updates: Partial<MangaPanelConfig>) => {
    playClick();
    onConfigChange({ ...config, ...updates });
  };

  const toggleMode = () => {
    playClick();
    const newMode = config.mode === 'automatic' ? 'manual' : 'automatic';
    handleConfigChange({ mode: newMode });
    if (newMode === 'automatic') {
      setCurrentStep(1); // Reset to first step in auto mode
    }
  };

  return (
    <div className="flex flex-col gap-3 p-3 border-2 border-inset border-gray-400 bg-[#fbfbfb] relative">
      {/* Header with Step Indicator */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <label className="font-pixel font-bold text-sm">📖 {t.mangaPanelConfig}</label>
          {config.mode === 'automatic' && (
            <div className="flex items-center gap-1">
              <span className="text-[9px] text-green-600 font-pixel animate-pulse">✨ {t.autoMode}</span>
              <span className="text-[8px] text-green-500 font-pixel">🤖 {t.handsFreeMode}</span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-1">
          {[1, 2, 3].map((step) => (
            <div
              key={step}
              className={`
                w-2 h-2 rounded-full transition-all
                ${currentStep >= step
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 step-active'
                  : 'bg-gray-300'}
              `}
              title={step === 1 ? t.step1Tooltip : step === 2 ? t.step2Tooltip : t.step3Tooltip}
            />
          ))}
        </div>
      </div>

      {/* Mode Toggle */}
      <div className="flex items-center gap-2 p-2 bg-white border border-gray-300 rounded-sm relative">
        <span className="text-xs font-pixel text-gray-700 flex-1">{t.panelMode}</span>
        <button
          onClick={toggleMode}
          className={`
            relative w-16 h-6 rounded-full border-2 transition-all
            ${config.mode === 'automatic'
              ? 'bg-gradient-to-r from-green-400 to-green-600 border-green-600'
              : 'bg-gradient-to-r from-blue-400 to-blue-600 border-blue-600'}
          `}
          onMouseEnter={() => setActiveTooltip('mode-toggle')}
          onMouseLeave={() => setActiveTooltip(null)}
        >
          <div
            className={`
              absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-transform
              ${config.mode === 'automatic' ? 'translate-x-0' : 'translate-x-10'}
            `}
          />
          <span className="absolute inset-0 flex items-center justify-center text-[8px] font-pixel text-white font-bold pointer-events-none">
            {config.mode === 'automatic' ? 'AUTO' : 'MAN'}
          </span>
        </button>
        {activeTooltip === 'mode-toggle' && (
          <div className="absolute z-50 top-full mt-2 right-0 p-2 bg-yellow-100 border-2 border-yellow-400 rounded-sm shadow-lg max-w-[200px]">
            <div className="text-[9px] font-pixel text-yellow-900">
              {config.mode === 'automatic'
                ? t.autoModeTooltip
                : t.manualModeTooltip}
            </div>
          </div>
        )}
      </div>

      {/* Automatic Mode - Smart Suggestions with Confidence */}
      {config.mode === 'automatic' && (
        <div className="space-y-2 animate-fade-in">
          <div className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 p-2 rounded-sm">
            <div className="flex items-center justify-between mb-1">
              <div className="text-[9px] font-pixel font-bold text-green-800">
                ✨ {t.autoDetected}
              </div>
              {logContent && (
                <div className="text-[8px] font-pixel text-green-600">
                  {t.confidence}: {Math.round((calculateConfigConfidence(config, logContent) || 0.7) * 100)}%
                </div>
              )}
            </div>
            <div className="text-[8px] font-pixel text-green-700 space-y-1">
              <div>• {t.panelLayout}: {t[`layout_${config.layout}` as keyof typeof t] || config.layout}</div>
              <div>• {t.panelCount}: {config.panelCount}</div>
              <div>• {t.composition}: {t[`composition_${config.composition}` as keyof typeof t] || config.composition}</div>
              {(config.speechBubbles || config.actionLines || config.screenTones) && (
                <div>• {t.visualEffects}: {
                  [
                    config.speechBubbles && t.speechBubbles,
                    config.actionLines && t.actionLines,
                    config.screenTones && t.screenTones,
                  ].filter(Boolean).join(', ')
                }</div>
              )}
            </div>
            {logContent && calculateConfigConfidence(config, logContent) >= 0.8 && (
              <div className="mt-2 text-[8px] font-pixel text-green-600 italic">
                ✓ {t.highConfidenceAutoApplied}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Manual Mode - Customization Options */}
      {config.mode === 'manual' && (
        <div className="space-y-3 animate-fade-in">
          {/* Panel Count */}
          <div className="space-y-1 relative">
            <div className="flex items-center justify-between">
              <label className="text-xs font-pixel font-bold text-gray-700">
                {t.panelCount}
              </label>
              <span className="text-[10px] font-pixel text-gray-500">
                {config.panelCount} {t.panels}
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="6"
              value={config.panelCount}
              onChange={(e) => handleConfigChange({ panelCount: parseInt(e.target.value) })}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              onMouseEnter={() => setActiveTooltip('panel-count')}
              onMouseLeave={() => setActiveTooltip(null)}
            />
            {activeTooltip === 'panel-count' && (
              <div className="absolute z-50 top-full mt-2 left-0 p-2 bg-yellow-100 border-2 border-yellow-400 rounded-sm shadow-lg max-w-[200px]">
                <div className="text-[9px] font-pixel text-yellow-900">
                  {t.panelCountTooltip}
                </div>
              </div>
            )}
          </div>

          {/* Layout Type */}
          <div className="space-y-1 relative">
            <label className="text-xs font-pixel font-bold text-gray-700 block">
              {t.panelLayout}
            </label>
            <div className="grid grid-cols-2 gap-1">
              {(['single', 'vertical-strip', 'grid', 'dynamic'] as const).map((layout) => (
                <button
                  key={layout}
                  onClick={() => handleConfigChange({ layout })}
                  className={`
                    py-1.5 px-2 border-2 text-[9px] font-pixel font-bold transition-all relative
                    ${config.layout === layout
                      ? 'bg-gradient-to-r from-pink-300 to-purple-300 border-pink-500 shadow-out text-black'
                      : 'bg-win-gray border-gray-400 text-gray-600 hover:bg-gray-200 active:shadow-in active:translate-y-[1px]'}
                  `}
                  onMouseEnter={() => setActiveTooltip(`layout-${layout}`)}
                  onMouseLeave={() => setActiveTooltip(null)}
                >
                  {t[`layout_${layout}` as keyof typeof t] || layout}
                </button>
              ))}
            </div>
            {activeTooltip?.startsWith('layout-') && (
              <div className="absolute z-50 top-full mt-2 left-0 p-2 bg-yellow-100 border-2 border-yellow-400 rounded-sm shadow-lg max-w-[200px]">
                <div className="text-[9px] font-pixel text-yellow-900">
                  {t[`${activeTooltip}Tooltip`]}
                </div>
              </div>
            )}
          </div>

          {/* Composition */}
          <div className="space-y-1">
            <label className="text-xs font-pixel font-bold text-gray-700 block">
              {t.composition}
            </label>
            <div className="grid grid-cols-3 gap-1">
              {(['close-up', 'medium', 'wide', 'mixed'] as const).map((comp) => (
                <button
                  key={comp}
                  onClick={() => handleConfigChange({ composition: comp })}
                  className={`
                    py-1.5 px-1 border-2 text-[9px] font-pixel font-bold transition-all
                    ${config.composition === comp
                      ? 'bg-gradient-to-r from-blue-300 to-pink-300 border-blue-500 shadow-out text-black'
                      : 'bg-win-gray border-gray-400 text-gray-600 hover:bg-gray-200 active:shadow-in active:translate-y-[1px]'}
                  `}
                  onMouseEnter={() => setActiveTooltip(`composition-${comp}`)}
                  onMouseLeave={() => setActiveTooltip(null)}
                >
                  {t[`composition_${comp}` as keyof typeof t] || comp}
                </button>
              ))}
            </div>
          </div>

          {/* Visual Effects Toggles */}
          <div className="space-y-1">
            <label className="text-xs font-pixel font-bold text-gray-700 block">
              {t.visualEffects}
            </label>
            <div className="grid grid-cols-3 gap-1">
              {[
                { key: 'speechBubbles', label: t.speechBubbles, icon: '💬' },
                { key: 'actionLines', label: t.actionLines, icon: '⚡' },
                { key: 'screenTones', label: t.screenTones, icon: '🎨' },
              ].map(({ key, label, icon }) => (
                <button
                  key={key}
                  onClick={() => handleConfigChange({ [key]: !config[key as keyof MangaPanelConfig] })}
                  className={`
                    py-1.5 px-1 border-2 text-[9px] font-pixel font-bold transition-all flex items-center justify-center gap-1
                    ${config[key as keyof MangaPanelConfig]
                      ? 'bg-gradient-to-r from-purple-300 to-pink-300 border-purple-500 shadow-out text-black'
                      : 'bg-win-gray border-gray-400 text-gray-600 hover:bg-gray-200 active:shadow-in active:translate-y-[1px]'}
                  `}
                  onMouseEnter={() => setActiveTooltip(key)}
                  onMouseLeave={() => setActiveTooltip(null)}
                >
                  <span>{icon}</span>
                  <span className="hidden sm:inline">{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Visual Preview Indicator */}
      <div className="bg-gradient-to-br from-pink-50 to-purple-50 border border-pink-200 p-2 rounded-sm">
        <div className="text-[9px] font-pixel font-bold text-pink-800 mb-2">
          📐 {t.previewLayout}
        </div>
        <div className="flex items-center justify-center gap-1 flex-wrap">
          {Array.from({ length: config.panelCount }).map((_, i) => (
            <div
              key={i}
              className={`
                border-2 border-pink-400 bg-white transition-all relative panel-preview-item
                ${config.layout === 'single' ? 'w-16 h-24' : ''}
                ${config.layout === 'vertical-strip' ? 'w-12 h-20' : ''}
                ${config.layout === 'grid' ? 'w-10 h-16' : ''}
                ${config.layout === 'dynamic' ? 'w-14 h-22' : ''}
              `}
            >
              {config.speechBubbles && (
                <div className="absolute top-1 right-1 w-2 h-2 bg-blue-300 rounded-full opacity-50" />
              )}
              {config.actionLines && (
                <div className="absolute bottom-1 left-1 w-3 h-0.5 bg-gray-400 opacity-50" />
              )}
              {config.screenTones && (
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-gray-200 to-transparent opacity-20" />
              )}
            </div>
          ))}
        </div>
        <div className="mt-2 text-[8px] font-pixel text-pink-700 text-center">
          {config.mode === 'automatic' ? t.autoDetected : t.manualCustomized}
        </div>
      </div>
    </div>
  );
};

/**
 * Auto-detects optimal manga panel configuration based on content (enhanced for hands-free)
 */
function detectOptimalPanelConfig(
  logContent?: string,
  preview?: string | null
): Partial<MangaPanelConfig> | null {
  if (!logContent && !preview) return null;

  const content = (logContent || '').toLowerCase();
  const config: Partial<MangaPanelConfig> = {};

  // Enhanced panel count detection with scoring
  let panelScore = 0;
  const hasMultipleSubjects = /(multiple|several|many|various|different|group|people|characters)/i.test(content);
  const hasSequence = /(step|stage|phase|sequence|order|first|then|next|finally|process|workflow)/i.test(content);
  const hasComparison = /(vs|versus|compare|comparison|difference|before|after|then|now)/i.test(content);
  const hasTimeline = /(timeline|chronological|history|evolution|progress|journey|time)/i.test(content);
  const hasList = /(list|item|bullet|numbered|1\.|2\.|3\.|first|second|third)/i.test(content);
  
  // Count explicit numbers/items
  const numberMatches = content.match(/\b(one|two|three|four|five|six|1|2|3|4|5|6)\b/gi) || [];
  const explicitCount = numberMatches.length;

  if (hasSequence) {
    const stepMatches = content.match(/(step|stage|phase)/gi) || [];
    panelScore = Math.max(stepMatches.length, 2);
  } else if (hasTimeline) {
    panelScore = 3;
  } else if (hasComparison) {
    panelScore = 2;
  } else if (hasMultipleSubjects) {
    panelScore = Math.min(4, Math.max(2, explicitCount || 3));
  } else if (hasList) {
    panelScore = Math.min(4, Math.max(2, explicitCount || 2));
  } else {
    panelScore = 1;
  }

  config.panelCount = Math.min(6, Math.max(1, panelScore));

  // Enhanced layout detection
  if (config.panelCount === 1) {
    config.layout = 'single';
  } else if (hasSequence || hasTimeline) {
    config.layout = 'vertical-strip';
  } else if (hasComparison || (hasMultipleSubjects && config.panelCount <= 4)) {
    config.layout = 'grid';
  } else {
    config.layout = 'dynamic';
  }

  // Enhanced composition detection with scoring
  const emotionScore = (content.match(/(emotion|feeling|expression|face|close|reaction|smile|sad|happy|angry)/gi) || []).length;
  const actionScore = (content.match(/(action|movement|running|jumping|fighting|moving|dynamic|speed)/gi) || []).length;
  const sceneScore = (content.match(/(scene|background|setting|environment|location|place|world|landscape)/gi) || []).length;

  if (emotionScore > actionScore && emotionScore > sceneScore) {
    config.composition = 'close-up';
  } else if (actionScore > sceneScore) {
    config.composition = 'medium';
  } else if (sceneScore > 2) {
    config.composition = 'wide';
  } else {
    config.composition = 'mixed';
  }

  // Enhanced visual effects detection
  const hasDialogue = /(text|speech|dialogue|talking|saying|words|quote|said|says|speaks)/i.test(content);
  const hasStrongAction = actionScore > 1 || /(speed|fast|quick|dynamic|movement|running|jumping)/i.test(content);
  const hasMood = /(mood|atmosphere|feeling|emotion|dramatic|dark|light|shadow|tone)/i.test(content);

  config.speechBubbles = hasDialogue;
  config.actionLines = hasStrongAction;
  config.screenTones = hasMood || emotionScore > 2;

  return config;
}

/**
 * Calculates confidence score for auto-detected configuration
 */
function calculateConfigConfidence(
  config: Partial<MangaPanelConfig>,
  logContent?: string
): number {
  if (!logContent) return 0.5; // Medium confidence without content

  const analysis = analyzeForMangaPanel(logContent);
  return analysis.confidence;
}

/**
 * Gets smart defaults based on image characteristics (for hands-free operation)
 */
function getSmartDefaults(preview?: string | null): Partial<MangaPanelConfig> | null {
  if (!preview) return null;

  // Default to single panel with mixed composition for unknown content
  // These are safe defaults that work well for most images
  return {
    panelCount: 1,
    layout: 'single',
    composition: 'mixed',
    speechBubbles: true, // Enable by default - can add text if needed
    actionLines: false, // Disable by default - only add if action detected
    screenTones: false, // Disable by default - keep clean
  };
}

