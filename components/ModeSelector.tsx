import React, { useEffect, useState } from 'react';
import { playClick } from '../services/audio';
import { analyzeForInfographic, InfographicRecommendation } from '../utils/infographicDetector';
import { analyzeLayout, LayoutAnalysis } from '../utils/layoutAnalyzer';
import { calculateQualityMetrics, getQualityBadgeColor, getQualityBadgeText, QualityMetrics } from '../utils/qualityMetrics';

export type ModeType = 'standard' | 'infographic' | 'manga-panel' | 'meme';
export type InfographicVariant = 'kawaii' | 'nekomimi' | 'y2k-sparkle';
export type InfographicIntensity = 1 | 2; // 1 = subtle, 2 = overzealous storyboard

interface ModeSelectorProps {
  mode: ModeType;
  variant?: InfographicVariant;
  intensity?: InfographicIntensity;
  onModeChange: (mode: ModeType) => void;
  onVariantChange?: (variant: InfographicVariant) => void;
  onIntensityChange?: (intensity: InfographicIntensity) => void;
  logContent?: string;
  prompt?: string;
  t: any;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({
  mode,
  variant = 'kawaii',
  intensity = 1,
  onModeChange,
  onVariantChange,
  onIntensityChange,
  logContent,
  prompt,
  t,
}) => {
  const [recommendation, setRecommendation] = useState<InfographicRecommendation | null>(null);
  const [layoutAnalysis, setLayoutAnalysis] = useState<LayoutAnalysis | null>(null);
  const [qualityMetrics, setQualityMetrics] = useState<QualityMetrics | null>(null);
  const [showSuggestion, setShowSuggestion] = useState(false);

  // Analyze content for intelligent recommendations
  useEffect(() => {
    if (logContent || prompt) {
      const analysis = analyzeForInfographic(logContent, prompt);
      setRecommendation(analysis);
      
      // Perform deep layout analysis for infographic mode
      if (mode === 'infographic') {
        const layout = analyzeLayout(logContent, prompt);
        setLayoutAnalysis(layout);
        
        // Calculate quality metrics
        const metrics = calculateQualityMetrics(mode, variant, layout, true, logContent);
        setQualityMetrics(metrics);
      } else if (analysis.shouldUseInfographic) {
        // Pre-analyze for suggestion
        const layout = analyzeLayout(logContent, prompt);
        setLayoutAnalysis(layout);
      }
      
      // Show suggestion if high confidence and not already in infographic mode
      if (analysis.shouldUseInfographic && analysis.confidence === 'high' && mode !== 'infographic') {
        setShowSuggestion(true);
      } else {
        setShowSuggestion(false);
      }
    }
  }, [logContent, prompt, mode]);

  // Auto-apply recommendation if high confidence
  useEffect(() => {
    if (recommendation && recommendation.shouldUseInfographic && recommendation.confidence === 'high') {
      if (mode !== 'infographic') {
        // Don't auto-switch, but suggest
      }
      if (recommendation.recommendedVariant !== variant && mode === 'infographic') {
        onVariantChange?.(recommendation.recommendedVariant);
      }
    }
  }, [recommendation, mode, variant, onVariantChange]);

  const handleModeClick = (newMode: ModeType) => {
    playClick();
    onModeChange(newMode);
    setShowSuggestion(false);
  };

  const handleVariantClick = (newVariant: InfographicVariant) => {
    playClick();
    onVariantChange?.(newVariant);
  };

  const handleIntensityClick = (newIntensity: InfographicIntensity) => {
    playClick();
    onIntensityChange?.(newIntensity);
  };

  const handleAcceptSuggestion = () => {
    playClick();
    if (recommendation) {
      onModeChange('infographic');
      onVariantChange?.(recommendation.recommendedVariant);
      setShowSuggestion(false);
    }
  };

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center justify-end">
        {recommendation && recommendation.shouldUseInfographic && (mode === 'infographic' || mode === 'manga-panel') && (
          <div className="flex items-center gap-1">
            {layoutAnalysis && layoutAnalysis.confidence > 0.5 && (
              <span className="text-[9px] text-blue-600 font-pixel" title={`Layout: ${layoutAnalysis.layoutType}`}>
                📐 {layoutAnalysis.layoutType}
              </span>
            )}
            <span className="text-[10px] text-green-600 font-pixel animate-pulse">✨ {t.optimized}</span>
          </div>
        )}
      </div>

      {/* Intelligent Suggestion Banner */}
      {showSuggestion && recommendation && (
        <div className="bg-gradient-to-r from-purple-100 to-pink-100 border-2 border-purple-300 p-2 rounded-sm animate-fade-in">
          <div className="flex items-start gap-2">
            <span className="text-lg">💡</span>
            <div className="flex-1">
              <div className="font-pixel font-bold text-xs text-purple-800 mb-1">{t.smartSuggestion}</div>
              <div className="font-pixel text-[10px] text-purple-700 mb-2">
                {recommendation.reasons.slice(0, 2).join(', ')}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleAcceptSuggestion}
                  className="px-2 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-[10px] font-pixel font-bold border-2 border-t-white border-l-white border-b-gray-600 border-r-gray-600 shadow-out hover:brightness-110 active:shadow-in active:translate-y-[1px]"
                >
                  {t.useInfographic}
                </button>
                <button
                  onClick={() => setShowSuggestion(false)}
                  className="px-2 py-1 bg-win-gray text-gray-700 text-[10px] font-pixel border-2 border-gray-400 hover:bg-gray-200 active:shadow-in active:translate-y-[1px]"
                >
                  {t.dismiss}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Mode Selection */}
      <div className="grid grid-cols-2 gap-2.5 p-2 bg-gradient-to-br from-white to-gray-50 border border-gray-300 rounded-sm shadow-in">
        <button
          onClick={() => handleModeClick('standard')}
          className={`
            py-2 px-2 border-2 font-pixel text-xs font-bold transition-all
            ${mode === 'standard'
              ? 'bg-gradient-to-r from-gal-pink to-gal-light border-t-white border-l-white border-b-gray-600 border-r-gray-600 shadow-out text-black'
              : 'bg-win-gray border-gray-400 text-gray-700 hover:brightness-110 active:shadow-in active:translate-y-[1px]'}
          `}
        >
          {t.standardMode}
        </button>
        <button
          onClick={() => handleModeClick('infographic')}
          className={`
            py-2 px-2 border-2 font-pixel text-xs font-bold transition-all relative overflow-hidden
            ${mode === 'infographic'
              ? 'bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 border-t-white border-l-white border-b-gray-600 border-r-gray-600 shadow-out text-white'
              : 'bg-win-gray border-gray-400 text-gray-700 hover:brightness-110 active:shadow-in active:translate-y-[1px]'}
          `}
        >
          {mode === 'infographic' && (
            <span className="absolute inset-0 bg-glitter opacity-30 pointer-events-none"></span>
          )}
          <span className="relative z-10">{t.infographicMode}</span>
        </button>
        <button
          onClick={() => handleModeClick('manga-panel')}
          className={`
            py-2 px-2 border-2 font-pixel text-xs font-bold transition-all relative overflow-hidden
            ${mode === 'manga-panel'
              ? 'bg-gradient-to-r from-pink-400 via-red-400 to-pink-400 border-t-white border-l-white border-b-gray-600 border-r-gray-600 shadow-out text-white'
              : 'bg-win-gray border-gray-400 text-gray-700 hover:brightness-110 active:shadow-in active:translate-y-[1px]'}
          `}
        >
          {mode === 'manga-panel' && (
            <span className="absolute inset-0 bg-glitter opacity-25 pointer-events-none"></span>
          )}
          <span className="relative z-10">📖 {t.mangaPanelMode}</span>
        </button>
        <button
          onClick={() => handleModeClick('meme')}
          className={`
            py-2 px-2 border-2 font-pixel text-xs font-bold transition-all relative overflow-hidden
            ${mode === 'meme'
              ? 'bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-400 border-t-white border-l-white border-b-gray-600 border-r-gray-600 shadow-out text-black'
              : 'bg-win-gray border-gray-400 text-gray-700 hover:brightness-110 active:shadow-in active:translate-y-[1px]'}
          `}
        >
          {mode === 'meme' && (
            <span className="absolute inset-0 opacity-20 pointer-events-none" style={{ background: 'repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(0,0,0,0.1) 2px, rgba(0,0,0,0.1) 4px)' }}></span>
          )}
          <span className="relative z-10">😂 {t.memeMode}</span>
        </button>
      </div>

      {/* Variant Selection (shown for infographic and manga-panel modes) */}
      {(mode === 'infographic' || mode === 'manga-panel') && (
        <div className="mt-2 pt-2 border-t border-gray-300">
          <div className="flex items-center justify-between mb-1">
            <label className="font-pixel font-bold text-xs text-gray-600">{t.variantSelector}</label>
            {recommendation && recommendation.recommendedVariant === variant && (
              <span className="text-[9px] text-green-600 font-pixel">✓ {t.recommended}</span>
            )}
          </div>
          
          {/* Layout Insights (shown when layout is detected) */}
          {layoutAnalysis && layoutAnalysis.confidence > 0.4 && (
            <div className="mb-2 p-1.5 bg-blue-50 border border-blue-200 rounded-sm">
              <div className="text-[9px] font-pixel text-blue-800 mb-1">
                <span className="font-bold">Layout Detected:</span> {layoutAnalysis.layoutType} ({Math.round(layoutAnalysis.confidence * 100)}% confidence)
              </div>
              <div className="text-[8px] font-pixel text-blue-700">
                {layoutAnalysis.complexity} complexity • {layoutAnalysis.recommendedStructure.sections} sections • {layoutAnalysis.recommendedStructure.flow} flow
              </div>
            </div>
          )}

          {/* Quality Metrics (shown in infographic and manga-panel modes) */}
          {qualityMetrics && (mode === 'infographic' || mode === 'manga-panel') && (
            <div className="mb-2 p-1.5 bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-sm">
              <div className="flex items-center justify-between mb-1">
                <div className="text-[9px] font-pixel font-bold text-gray-800">
                  Quality Score
                </div>
                <div className={`text-[10px] font-pixel font-bold ${getQualityBadgeColor(qualityMetrics.overallScore)}`}>
                  {qualityMetrics.overallScore}/100 - {getQualityBadgeText(qualityMetrics.overallScore)}
                </div>
              </div>
              <div className="grid grid-cols-5 gap-1 text-[7px] font-pixel text-gray-600">
                <div>Layout: {qualityMetrics.dimensions.layout}</div>
                <div>Visual: {qualityMetrics.dimensions.visual}</div>
                <div>Content: {qualityMetrics.dimensions.content}</div>
                <div>Engage: {qualityMetrics.dimensions.engagement}</div>
                <div>Tech: {qualityMetrics.dimensions.technical}</div>
              </div>
              {qualityMetrics.recommendations.length > 0 && (
                <div className="mt-1 text-[8px] font-pixel text-green-700">
                  ✓ {qualityMetrics.recommendations[0]}
                </div>
              )}
            </div>
          )}

          {/* Transformation Intensity (only for infographic mode) */}
          {mode === 'infographic' && (
            <div className="mb-2">
              <div className="flex items-center justify-between mb-1">
                <label className="font-pixel font-bold text-xs text-gray-600">Transformation Intensity</label>
              </div>
              <div className="grid grid-cols-2 gap-1">
                <button
                  onClick={() => handleIntensityClick(1)}
                  className={`
                    py-1.5 px-1 border-2 font-pixel text-[10px] font-bold transition-all relative
                    ${intensity === 1
                      ? 'bg-gradient-to-br from-blue-300 to-cyan-300 border-t-white border-l-white border-b-gray-600 border-r-gray-600 shadow-out text-black'
                      : 'bg-win-gray border-gray-400 text-gray-600 hover:bg-gray-200 active:shadow-in active:translate-y-[1px]'}
                  `}
                  title="Children's educational poster style - easy to understand data"
                >
                  <span className="relative z-10">Level 1: Educational 📚✨</span>
                </button>
                <button
                  onClick={() => handleIntensityClick(2)}
                  className={`
                    py-1.5 px-1 border-2 font-pixel text-[10px] font-bold transition-all relative
                    ${intensity === 2
                      ? 'bg-gradient-to-br from-pink-400 via-purple-400 to-pink-400 border-t-white border-l-white border-b-gray-600 border-r-gray-600 shadow-out text-white'
                      : 'bg-win-gray border-gray-400 text-gray-600 hover:bg-gray-200 active:shadow-in active:translate-y-[1px]'}
                  `}
                  title="Recreate as crazy corporate meeting with gyaru cat girls"
                >
                  {intensity === 2 && (
                    <span className="absolute inset-0 bg-glitter opacity-30 pointer-events-none"></span>
                  )}
                  <span className="relative z-10">Level 2: Corporate × Gyaru 🎬💼</span>
                </button>
              </div>
              <div className="mt-1 text-[8px] font-pixel text-gray-500">
                {intensity === 1 
                  ? 'Children\'s educational poster: Pastel, chibi, kawaii - makes data easy to understand!'
                  : 'MAJOR CRAZY SCENE: Corporate meeting meets gyaru cat girls - INSANELY chaotic!'}
              </div>
            </div>
          )}

          <div className="grid grid-cols-3 gap-1">
            <button
              onClick={() => handleVariantClick('kawaii')}
              className={`
                py-1.5 px-1 border-2 font-pixel text-[10px] font-bold transition-all relative
                ${variant === 'kawaii'
                  ? 'bg-gradient-to-br from-pink-300 to-purple-300 border-t-white border-l-white border-b-gray-600 border-r-gray-600 shadow-out text-black'
                  : 'bg-win-gray border-gray-400 text-gray-600 hover:bg-gray-200 active:shadow-in active:translate-y-[1px]'}
              `}
            >
              {variant === 'kawaii' && (
                <span className="absolute inset-0 bg-glitter opacity-20 pointer-events-none"></span>
              )}
              <span className="relative z-10">✨ {t.kawaiiVariant}</span>
            </button>
            <button
              onClick={() => handleVariantClick('nekomimi')}
              className={`
                py-1.5 px-1 border-2 font-pixel text-[10px] font-bold transition-all relative
                ${variant === 'nekomimi'
                  ? 'bg-gradient-to-br from-blue-300 to-pink-300 border-t-white border-l-white border-b-gray-600 border-r-gray-600 shadow-out text-black'
                  : 'bg-win-gray border-gray-400 text-gray-600 hover:bg-gray-200 active:shadow-in active:translate-y-[1px]'}
              `}
            >
              {variant === 'nekomimi' && (
                <span className="absolute inset-0 bg-glitter opacity-20 pointer-events-none"></span>
              )}
              <span className="relative z-10">🐈 {t.nekomimiVariant}</span>
            </button>
            <button
              onClick={() => handleVariantClick('y2k-sparkle')}
              className={`
                py-1.5 px-1 border-2 font-pixel text-[10px] font-bold transition-all relative
                ${variant === 'y2k-sparkle'
                  ? 'bg-gradient-to-br from-yellow-300 via-pink-300 to-purple-300 border-t-white border-l-white border-b-gray-600 border-r-gray-600 shadow-out text-black'
                  : 'bg-win-gray border-gray-400 text-gray-600 hover:bg-gray-200 active:shadow-in active:translate-y-[1px]'}
              `}
            >
              {variant === 'y2k-sparkle' && (
                <span className="absolute inset-0 bg-glitter opacity-30 pointer-events-none"></span>
              )}
              <span className="relative z-10">💫 {t.y2kSparkleVariant}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

