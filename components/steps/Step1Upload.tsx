import React from 'react';
import { ImagePreview } from '../ImagePreview';
import { InfographicVariant, InfographicIntensity } from '../ModeSelector';
import { playClick } from '../../services/audio';
import { analyzeForInfographic, InfographicRecommendation } from '../../utils/infographicDetector';
import { analyzeLayout, LayoutAnalysis } from '../../utils/layoutAnalyzer';
import { calculateQualityMetrics, getQualityBadgeColor, QualityMetrics } from '../../utils/qualityMetrics';

interface Step1UploadProps {
  preview: string | null;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  variant: InfographicVariant;
  intensity?: InfographicIntensity;
  onVariantChange: (variant: InfographicVariant) => void;
  onIntensityChange?: (intensity: InfographicIntensity) => void;
  logContent?: string;
  prompt?: string;
  totalSteps: number;
  t: any;
}

export const Step1Upload: React.FC<Step1UploadProps> = ({
  preview,
  fileInputRef,
  onFileChange,
  variant,
  intensity,
  onVariantChange,
  onIntensityChange,
  logContent,
  prompt,
  totalSteps,
  t,
}) => {
  const [recommendation, setRecommendation] = React.useState<InfographicRecommendation | null>(null);
  const [layoutAnalysis, setLayoutAnalysis] = React.useState<LayoutAnalysis | null>(null);
  const [qualityMetrics, setQualityMetrics] = React.useState<QualityMetrics | null>(null);

  // Analyze content for intelligent recommendations (always infographic mode)
  React.useEffect(() => {
    if (logContent || prompt) {
      const analysis = analyzeForInfographic(logContent, prompt);
      setRecommendation(analysis);
      
      // Always perform layout analysis (always infographic mode)
      const layout = analyzeLayout(logContent, prompt);
      setLayoutAnalysis(layout);
      const metrics = calculateQualityMetrics('infographic', variant, layout, !!preview, logContent);
      setQualityMetrics(metrics);
    }
  }, [logContent, prompt, variant, preview]);

  const handleVariantClick = (newVariant: InfographicVariant) => {
    playClick();
    onVariantChange?.(newVariant);
  };

  const isStepComplete = !!preview;

  return (
    <div className="flex flex-col gap-4 max-w-5xl mx-auto w-full">
      {/* Step Header with Instructions */}
      <div className="bg-white border border-gray-400 shadow-sm p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-lg">📸</span>
            <span className="font-pixel font-bold text-base text-gray-800">{t.step1Title}</span>
            {isStepComplete && (
              <span className="text-green-600 font-pixel text-sm">✓ Complete</span>
            )}
          </div>
          <span className="text-xs font-pixel text-gray-600 bg-gray-100 px-2 py-1 rounded">Step 1 of {totalSteps}</span>
        </div>
        <p className="text-xs font-pixel text-gray-600 mb-3">
          Upload your source image and configure transformation settings. Once complete, proceed to analysis.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-4">
        {/* Image Upload */}
        <div className="bg-white border border-gray-400 shadow-sm">
          <div className="bg-[#c0c0c0] border-b border-gray-500 px-3 py-1.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm">📸</span>
              <span className="font-pixel font-bold text-sm text-gray-800">Source Image</span>
            </div>
            {isStepComplete && (
              <span className="text-[10px] text-green-600 font-pixel">✓ Uploaded</span>
            )}
          </div>
          
          <div className="p-4 min-h-[400px] flex items-center justify-center">
            <ImagePreview
              preview={preview}
              fileInputRef={fileInputRef}
              onFileChange={onFileChange}
              t={t}
            />
          </div>
          {!preview && (
            <div className="px-4 pb-4">
              <p className="text-[10px] font-pixel text-gray-500 text-center">
                Click or drag an image to upload
              </p>
            </div>
          )}
        </div>

        {/* System Properties */}
        <div className="flex flex-col gap-3 bg-white border border-gray-400 shadow-sm h-fit">
          <div className="bg-[#c0c0c0] border-b border-gray-500 px-3 py-1.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm">⚙️</span>
              <span className="font-pixel font-bold text-sm text-gray-800">{t.systemProperties}</span>
            </div>
            <span className="text-xs font-pixel text-gray-600">
              📊
            </span>
          </div>

          <div className="p-4 flex flex-col gap-4">
            {/* Infographic Mode Info */}
            <div className="p-3 bg-gray-50 border border-gray-300">
              <p className="text-xs font-pixel text-gray-700 mb-2">
                Mode: <span className="font-bold">📊 {t.infographicMode}</span>
              </p>
              <p className="text-[10px] font-pixel text-gray-600">
                Transform images into kawaii infographics
              </p>
            </div>

            {/* Variant and Intensity Settings */}
            <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between mb-1">
                  <label className="font-pixel font-bold text-xs text-gray-700">
                    {t.variantSelector}
                  </label>
                  {recommendation && recommendation.recommendedVariant === variant && (
                    <span className="text-[9px] text-green-600 font-pixel">✓</span>
                  )}
                </div>

                {/* Variant Selection */}
                <div className="grid grid-cols-3 gap-1.5">
                  <button
                    onClick={() => handleVariantClick('kawaii')}
                    className={`
                      py-1.5 px-1 border border-gray-400 font-pixel text-[10px] font-bold transition-all
                      ${variant === 'kawaii'
                        ? 'bg-blue-600 text-white border-blue-700'
                        : 'bg-[#e0e0e0] text-gray-700 hover:bg-gray-300 active:bg-gray-400'}
                    `}
                  >
                    ✨ {t.kawaiiVariant}
                  </button>
                  <button
                    onClick={() => handleVariantClick('nekomimi')}
                    className={`
                      py-1.5 px-1 border border-gray-400 font-pixel text-[10px] font-bold transition-all
                      ${variant === 'nekomimi'
                        ? 'bg-blue-600 text-white border-blue-700'
                        : 'bg-[#e0e0e0] text-gray-700 hover:bg-gray-300 active:bg-gray-400'}
                    `}
                  >
                    🐈 {t.nekomimiVariant}
                  </button>
                  <button
                    onClick={() => handleVariantClick('y2k-sparkle')}
                    className={`
                      py-1.5 px-1 border border-gray-400 font-pixel text-[10px] font-bold transition-all
                      ${variant === 'y2k-sparkle'
                        ? 'bg-blue-600 text-white border-blue-700'
                        : 'bg-[#e0e0e0] text-gray-700 hover:bg-gray-300 active:bg-gray-400'}
                    `}
                  >
                    💫 {t.y2kSparkleVariant}
                  </button>
                </div>

                {/* Quality Metrics */}
                {qualityMetrics && (
                  <div className="mt-2 p-2 bg-gray-50 border border-gray-300">
                    <div className="flex items-center justify-between mb-1">
                      <div className="text-[9px] font-pixel text-gray-700">Quality</div>
                      <div className={`text-[10px] font-pixel font-bold ${getQualityBadgeColor(qualityMetrics.overallScore)}`}>
                        {qualityMetrics.overallScore}/100
                      </div>
                    </div>
                  </div>
                )}
              </div>

            {/* Transformation Intensity */}
            <div className="flex flex-col gap-2.5 border-t border-gray-300 pt-3">
                <div className="flex items-center justify-between mb-1">
                  <label className="font-pixel font-bold text-xs text-gray-700">
                    Transformation Intensity
                  </label>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    onClick={() => onIntensityChange?.(1)}
                    className={`
                      py-1.5 px-1 border border-gray-400 font-pixel text-[10px] font-bold transition-all
                      ${intensity === 1
                        ? 'bg-blue-600 text-white border-blue-700'
                        : 'bg-[#e0e0e0] text-gray-700 hover:bg-gray-300 active:bg-gray-400'}
                    `}
                    title="Children's educational poster style - easy to understand data"
                  >
                    Level 1: Educational 📚✨
                  </button>
                  <button
                    onClick={() => onIntensityChange?.(2)}
                    className={`
                      py-1.5 px-1 border border-gray-400 font-pixel text-[10px] font-bold transition-all relative
                      ${intensity === 2
                        ? 'bg-gradient-to-br from-pink-500 via-purple-500 to-pink-500 text-white border-pink-600'
                        : 'bg-[#e0e0e0] text-gray-700 hover:bg-gray-300 active:bg-gray-400'}
                    `}
                    title="Recreate as crazy corporate meeting with gyaru cat girls"
                  >
                    {intensity === 2 && (
                      <span className="absolute inset-0 opacity-20 pointer-events-none" style={{
                        background: 'repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)'
                      }}></span>
                    )}
                    <span className="relative z-10">Level 2: Corporate × Gyaru 🎬💼</span>
                  </button>
                </div>
                <div className="text-[9px] font-pixel text-gray-600">
                  {intensity === 1 
                    ? 'Children\'s educational poster: Pastel, chibi, kawaii - makes data easy to understand!'
                    : 'MAJOR CRAZY SCENE: Corporate meeting meets gyaru cat girls - INSANELY chaotic!'}
                </div>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
};

