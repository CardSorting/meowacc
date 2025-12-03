import React, { useEffect, useState } from 'react';
import { playClick } from '../services/audio';
import { analyzeForInfographic, InfographicRecommendation } from '../utils/infographicDetector';
import { analyzeLayout, LayoutAnalysis } from '../utils/layoutAnalyzer';
import { calculateQualityMetrics, getQualityBadgeColor, getQualityBadgeText, QualityMetrics } from '../utils/qualityMetrics';
import { InfographicVariant, InfographicIntensity } from '../src/types/prompts';

// Re-export for backward compatibility
export type { InfographicVariant, InfographicIntensity };

interface ModeSelectorProps {
  variant?: InfographicVariant;
  intensity?: InfographicIntensity;
  onVariantChange?: (variant: InfographicVariant) => void;
  onIntensityChange?: (intensity: InfographicIntensity) => void;
  logContent?: string;
  prompt?: string;
  t: any;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({
  variant = 'kawaii',
  intensity = 1,
  onVariantChange,
  onIntensityChange,
  logContent,
  prompt,
  t,
}) => {
  const [recommendation, setRecommendation] = useState<InfographicRecommendation | null>(null);
  const [layoutAnalysis, setLayoutAnalysis] = useState<LayoutAnalysis | null>(null);
  const [qualityMetrics, setQualityMetrics] = useState<QualityMetrics | null>(null);

  // Analyze content for intelligent recommendations
  useEffect(() => {
    if (logContent || prompt) {
      const analysis = analyzeForInfographic(logContent, prompt);
      setRecommendation(analysis);
      
      // Always perform layout analysis (always infographic mode)
      const layout = analyzeLayout(logContent, prompt);
      setLayoutAnalysis(layout);
      
      // Calculate quality metrics
      const metrics = calculateQualityMetrics('infographic', variant, layout, true, logContent);
      setQualityMetrics(metrics);
    }
  }, [logContent, prompt, variant]);

  // Auto-apply recommended variant if high confidence
  useEffect(() => {
    if (recommendation && recommendation.shouldUseInfographic && recommendation.confidence === 'high') {
      if (recommendation.recommendedVariant !== variant) {
        onVariantChange?.(recommendation.recommendedVariant);
      }
    }
  }, [recommendation, variant, onVariantChange]);

  const handleVariantClick = (newVariant: InfographicVariant) => {
    playClick();
    onVariantChange?.(newVariant);
  };

  const handleIntensityClick = (newIntensity: InfographicIntensity) => {
    playClick();
    onIntensityChange?.(newIntensity);
  };

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center justify-end">
        {recommendation && recommendation.shouldUseInfographic && (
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
      
      {/* Variant Selection */}
      <div className="p-2 bg-gradient-to-br from-white to-gray-50 border border-gray-300 rounded-sm shadow-in">
        <div className="flex items-center justify-between mb-2">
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

        {/* Quality Metrics */}
        {qualityMetrics && (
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

        {/* Transformation Intensity */}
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

        {/* Variant Buttons */}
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
    </div>
  );
};
