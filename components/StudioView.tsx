import React, { useEffect, useState } from 'react';
import { ImagePreview } from './ImagePreview';
import { BrainLog } from './BrainLog';
import { ModeType, InfographicVariant } from './ModeSelector';
import { MangaPanelConfig, MangaPanelConfig as MangaPanelConfigType } from './MangaPanelConfig';
import { playClick } from '../services/audio';
import { analyzeForInfographic, InfographicRecommendation } from '../utils/infographicDetector';
import { analyzeLayout, LayoutAnalysis } from '../utils/layoutAnalyzer';
import { calculateQualityMetrics, getQualityBadgeColor, getQualityBadgeText, QualityMetrics } from '../utils/qualityMetrics';

interface StudioViewProps {
  preview: string | null;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onAnalyze: () => void;
  onGenerate: () => void;
  analyzing: boolean;
  loading: boolean;
  logContent: string;
  isLogActive: boolean;
  prompt?: string;
  mode: ModeType;
  variant: InfographicVariant;
  onModeChange: (mode: ModeType) => void;
  onVariantChange: (variant: InfographicVariant) => void;
  mangaPanelConfig?: MangaPanelConfigType;
  onMangaPanelConfigChange?: (config: MangaPanelConfigType) => void;
  t: any;
}

export const StudioView: React.FC<StudioViewProps> = ({
  preview,
  fileInputRef,
  onFileChange,
  onAnalyze,
  onGenerate,
  analyzing,
  loading,
  logContent,
  isLogActive,
  prompt,
  mode,
  variant,
  onModeChange,
  onVariantChange,
  mangaPanelConfig,
  onMangaPanelConfigChange,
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
      
      // Perform deep layout analysis for infographic mode
      if (mode === 'infographic') {
        const layout = analyzeLayout(logContent, prompt);
        setLayoutAnalysis(layout);
        
        // Calculate quality metrics
        const metrics = calculateQualityMetrics(mode, variant, layout, !!preview, logContent);
        setQualityMetrics(metrics);
      } else if (mode === 'manga-panel') {
        const layout = analyzeLayout(logContent, prompt);
        setLayoutAnalysis(layout);
        const metrics = calculateQualityMetrics('infographic', variant, layout, !!preview, logContent);
        setQualityMetrics(metrics);
      } else if (analysis.shouldUseInfographic) {
        // Pre-analyze for suggestion
        const layout = analyzeLayout(logContent, prompt);
        setLayoutAnalysis(layout);
      }
    }
  }, [logContent, prompt, mode, variant, preview]);

  const handleVariantClick = (newVariant: InfographicVariant) => {
    playClick();
    onVariantChange?.(newVariant);
  };
  return (
    <div className="flex flex-col h-full bg-[#f0f0f0] overflow-hidden">
      {/* Menu Bar */}
      <div className="flex bg-win-gray border-b border-white shadow-sm px-1 py-0.5 gap-2 text-sm font-pixel select-none shrink-0 items-center justify-between">
        <div className="flex gap-2">
          <span className="underline cursor-pointer hover:bg-blue-800 hover:text-white px-1">{t.file}</span>
          <span className="underline cursor-pointer hover:bg-blue-800 hover:text-white px-1">{t.edit}</span>
          <span className="underline cursor-pointer hover:bg-blue-800 hover:text-white px-1">{t.view}</span>
          <span className="underline cursor-pointer hover:bg-blue-800 hover:text-white px-1">{t.help}</span>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-win-gray p-1 border-b border-gray-400 flex gap-2 shrink-0 overflow-x-auto">
        <button className="w-8 h-8 border border-gray-400 bg-win-light flex items-center justify-center active:border-black active:bg-gray-200">💾</button>
        <button className="w-8 h-8 border border-gray-400 bg-win-light flex items-center justify-center active:border-black active:bg-gray-200">🖨️</button>
        <div className="w-[1px] bg-gray-400 h-full mx-1"></div>
        <button className="w-8 h-8 border border-gray-400 bg-win-light flex items-center justify-center active:border-black active:bg-gray-200">✨</button>
      </div>

      {/* Address Bar */}
      <div className="bg-win-gray px-2 py-1 flex items-center gap-2 font-pixel shrink-0 text-sm md:text-base border-b border-gray-400">
        <span>{t.addressLabel}</span>
        <div className="flex-1 bg-white border border-gray-500 inset-shadow px-1 h-6 flex items-center overflow-hidden whitespace-nowrap">
          {t.addressPath}
        </div>
        <span className="text-green-600 cursor-pointer">{t.go}</span>
      </div>

      {/* Main Split View */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Left Sidebar */}
        <div className="md:w-48 bg-white border-r border-gray-400 flex md:flex-col overflow-x-auto md:overflow-y-auto shrink-0 p-1 md:p-2 gap-1 md:gap-2">
          {/* Upload Image */}
          <div 
            onClick={() => {
              playClick();
              fileInputRef.current?.click();
            }}
            className="flex items-center gap-2 p-1 hover:bg-blue-600 hover:text-white cursor-pointer group rounded-sm min-w-[100px] md:min-w-0 transition-colors"
          >
            <span className="text-xl">📂</span>
            <span className="font-pixel text-sm truncate">{t.myPictures}</span>
          </div>
          
          {/* Viral Influencer Mode (Default General-Purpose Transformation) */}
          <div 
            onClick={() => {
              playClick();
              onModeChange('standard');
            }}
            className={`flex items-center gap-2 p-1 cursor-pointer group rounded-sm min-w-[100px] md:min-w-0 transition-colors ${
              mode === 'standard' 
                ? 'bg-blue-600 text-white' 
                : 'hover:bg-blue-600 hover:text-white'
            }`}
          >
            <span className="text-xl">🐈</span>
            <span className="font-pixel text-sm truncate">{t.nekomimiGen}</span>
          </div>
          
          {/* Infographic Mode */}
          <div 
            onClick={() => {
              playClick();
              onModeChange('infographic');
            }}
            className={`flex items-center gap-2 p-1 cursor-pointer group rounded-sm min-w-[100px] md:min-w-0 transition-colors ${
              mode === 'infographic' 
                ? 'bg-blue-600 text-white' 
                : 'hover:bg-blue-600 hover:text-white'
            }`}
          >
            <span className="text-xl">📊</span>
            <span className="font-pixel text-sm truncate">{t.infographicMode}</span>
          </div>
          
          {/* Manga Panel Mode */}
          <div 
            onClick={() => {
              playClick();
              onModeChange('manga-panel');
            }}
            className={`flex items-center gap-2 p-1 cursor-pointer group rounded-sm min-w-[100px] md:min-w-0 transition-colors ${
              mode === 'manga-panel' 
                ? 'bg-blue-600 text-white' 
                : 'hover:bg-blue-600 hover:text-white'
            }`}
          >
            <span className="text-xl">📖</span>
            <span className="font-pixel text-sm truncate">{t.mangaPanelMode}</span>
          </div>
          
          {/* Meme Mode */}
          <div 
            onClick={() => {
              playClick();
              onModeChange('meme');
            }}
            className={`flex items-center gap-2 p-1 cursor-pointer group rounded-sm min-w-[100px] md:min-w-0 transition-colors ${
              mode === 'meme' 
                ? 'bg-blue-600 text-white' 
                : 'hover:bg-blue-600 hover:text-white'
            }`}
          >
            <span className="text-xl">😂</span>
            <span className="font-pixel text-sm truncate">{t.memeMode}</span>
          </div>
        </div>

        {/* Right Content Area */}
        <div className="flex-1 bg-white p-3 md:p-5 overflow-y-auto flex flex-col gap-6 relative">
          <div className="absolute inset-0 bg-glitter opacity-30 pointer-events-none"></div>

          <div className="z-10 flex flex-col gap-6 h-full">
            {/* Grid 1: Step 1 (Image Preview) and System Properties */}
            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-5">
              {/* Step 1: Image Preview */}
              <div className="flex flex-col gap-3 bg-win-gray border-2 border-t-white border-l-white border-b-black border-r-black p-4 shadow-out">
                {/* Step 1 Header */}
                <div className="relative">
                  <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 px-4 py-2.5 text-white font-gal font-bold text-base shadow-lg border-2 border-t-white border-l-white border-b-blue-900 border-r-blue-900 relative overflow-hidden">
                    <div className="absolute inset-0 bg-glitter opacity-25 pointer-events-none"></div>
                    <span className="relative z-10 flex items-center gap-2.5">
                      <span className="text-xl">📸</span>
                      <span>{t.step1Title}</span>
                      <span className="ml-auto text-xs font-pixel opacity-90 bg-white/20 px-2 py-0.5 rounded border border-white/30">
                        SOURCE
                      </span>
                    </span>
                  </div>
                  <div className="h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
                </div>
                
                <div className="flex-1 min-h-[300px]">
                  <ImagePreview
                    preview={preview}
                    fileInputRef={fileInputRef}
                    onFileChange={onFileChange}
                    t={t}
                  />
                </div>
              </div>

              {/* System Properties */}
              <div className="flex flex-col gap-4 bg-win-gray border-2 border-t-white border-l-white border-b-black border-r-black p-4 shadow-out h-fit">
                {/* System Properties Header - Enhanced */}
                <div className="relative">
                  <div className="bg-gradient-to-r from-purple-700 via-pink-600 to-purple-700 px-4 py-2.5 text-white font-gal font-bold text-base shadow-lg border-2 border-t-white border-l-white border-b-purple-900 border-r-purple-900 relative overflow-hidden">
                    <div className="absolute inset-0 bg-glitter opacity-20 pointer-events-none"></div>
                    <span className="relative z-10 flex items-center gap-2.5">
                      <span className="text-lg">⚙️</span>
                      {t.systemProperties}
                      <span className="ml-auto text-xs font-pixel opacity-90 bg-white/20 px-2 py-0.5 rounded border border-white/30">
                        {mode === 'standard' && '🐈 ' + t.standardMode}
                        {mode === 'infographic' && '📊 ' + t.infographicMode}
                        {mode === 'manga-panel' && '📖 ' + t.mangaPanelMode}
                        {mode === 'meme' && '😂 ' + t.memeMode}
                      </span>
                    </span>
                  </div>
                  <div className="h-1 bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600"></div>
                </div>

                {/* Mode-Specific Settings */}
                {(mode === 'infographic' || mode === 'manga-panel') && (
                  <div className="flex flex-col gap-3 border-t-2 border-gray-400 pt-4 mt-1">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-1.5 h-5 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full shadow-sm"></div>
                      <label className="font-pixel font-bold text-sm text-gray-800 uppercase tracking-wider">
                        {t.variantSelector}
                      </label>
                      {recommendation && recommendation.recommendedVariant === variant && (
                        <span className="text-[9px] text-green-600 font-pixel ml-auto bg-green-50 px-1.5 py-0.5 rounded border border-green-200">✓ {t.recommended}</span>
                      )}
                    </div>

                    {/* Layout Insights (shown when layout is detected) */}
                    {layoutAnalysis && layoutAnalysis.confidence > 0.4 && (
                      <div className="p-2 bg-blue-50 border border-blue-200 rounded-sm">
                        <div className="text-[9px] font-pixel text-blue-800 mb-1">
                          <span className="font-bold">Layout Detected:</span> {layoutAnalysis.layoutType} ({Math.round(layoutAnalysis.confidence * 100)}% confidence)
                        </div>
                        <div className="text-[8px] font-pixel text-blue-700">
                          {layoutAnalysis.complexity} complexity • {layoutAnalysis.recommendedStructure.sections} sections • {layoutAnalysis.recommendedStructure.flow} flow
                        </div>
                      </div>
                    )}

                    {/* Quality Metrics (shown in infographic and manga-panel modes) */}
                    {qualityMetrics && (
                      <div className="p-2 bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-sm">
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

                    {/* Variant Selection */}
                    <div className="grid grid-cols-3 gap-2 p-2 bg-gradient-to-br from-white to-gray-50 border border-gray-300 rounded-sm shadow-in">
                      <button
                        onClick={() => handleVariantClick('kawaii')}
                        className={`
                          py-2 px-1 border-2 font-pixel text-[10px] font-bold transition-all relative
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
                          py-2 px-1 border-2 font-pixel text-[10px] font-bold transition-all relative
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
                          py-2 px-1 border-2 font-pixel text-[10px] font-bold transition-all relative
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

                {/* Manga Panel Configuration (only shown in manga-panel mode) */}
                {mode === 'manga-panel' && mangaPanelConfig && onMangaPanelConfigChange && (
                  <div className="border-t-2 border-gray-400 pt-4 mt-1">
                    <MangaPanelConfig
                      config={mangaPanelConfig}
                      onConfigChange={onMangaPanelConfigChange}
                      preview={preview}
                      logContent={logContent}
                      prompt={prompt}
                      variant={variant}
                      onVariantChange={onVariantChange}
                      t={t}
                    />
                  </div>
                )}

                {/* Action Buttons */}
                <div className="mt-auto pt-3 border-t-2 border-gray-400">
                  <button
                    onClick={onGenerate}
                    disabled={!preview || loading || analyzing}
                    className={`
                      w-full py-3 border-2 font-pixel text-lg font-bold shadow-out active:shadow-in active:translate-y-[1px] transition-all
                      ${!preview || loading || analyzing
                        ? 'bg-gray-300 text-gray-500 border-gray-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-blue-600 to-blue-700 text-white border-t-blue-400 border-l-blue-400 border-b-blue-900 border-r-blue-900 hover:from-blue-700 hover:to-blue-800 hover:shadow-lg'}
                    `}
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="animate-spin">⚙️</span>
                        {t.processing}
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        <span>🚀</span>
                        {t.launch}
                      </span>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Grid 2: Step 2 (Magic) and Brain Log */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-5">
              {/* Step 2: Magic Section */}
              <div className="flex flex-col gap-4 bg-win-gray border-2 border-t-white border-l-white border-b-black border-r-black p-4 shadow-out h-fit">
                {/* Step 2 Header */}
                <div className="relative">
                  <div className="bg-gradient-to-r from-pink-600 via-yellow-500 to-pink-600 px-4 py-2.5 text-white font-gal font-bold text-base shadow-lg border-2 border-t-white border-l-white border-b-pink-900 border-r-pink-900 relative overflow-hidden">
                    <div className="absolute inset-0 bg-glitter opacity-25 pointer-events-none"></div>
                    <span className="relative z-10 flex items-center gap-2.5">
                      <span className="text-xl">✨</span>
                      <span>{t.step2Title}</span>
                      <span className="ml-auto text-xs font-pixel opacity-90 bg-white/20 px-2 py-0.5 rounded border border-white/30">
                        PROCESS
                      </span>
                    </span>
                  </div>
                  <div className="h-1 bg-gradient-to-r from-pink-500 via-yellow-400 to-pink-500"></div>
                </div>
                
                <div className="flex flex-col gap-3.5 p-4 border-2 border-inset border-gray-400 bg-gradient-to-br from-[#fbfbfb] to-[#f5f5f5] shadow-in">
                  {!preview && (
                    <div className="text-center py-3 px-3 bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-300 rounded-sm shadow-sm">
                      <p className="text-[11px] text-yellow-800 font-pixel font-bold">
                        ⚠️ {t.uploadFirst}
                      </p>
                    </div>
                  )}
                  
                  <button
                    disabled={!preview || analyzing}
                    onClick={onAnalyze}
                    className={`
                      w-full py-4 px-4 border-2 font-gal font-bold text-sm flex items-center justify-center gap-2.5 transition-all relative overflow-hidden
                      ${!preview
                        ? 'bg-gray-200 border-gray-400 text-gray-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-gal-pink via-pink-400 to-gal-light border-t-white border-l-white border-b-gray-600 border-r-gray-600 shadow-out hover:brightness-110 hover:shadow-lg active:shadow-in active:translate-y-[1px] text-black'}
                    `}
                  >
                    {!preview ? null : (
                      <span className="absolute inset-0 bg-glitter opacity-25 pointer-events-none"></span>
                    )}
                    <span className="relative z-10 flex items-center gap-2.5">
                      {analyzing ? (
                        <>
                          <span className="animate-spin text-lg">⚙️</span>
                          <span>{t.reading}</span>
                        </>
                      ) : (
                        <>
                          <span className="text-lg">✨</span>
                          <span>{t.autoWritePrompt}</span>
                        </>
                      )}
                    </span>
                  </button>
                  
                  <div className="text-center px-2 pt-1">
                    <p className="text-[10px] text-gray-600 font-pixel leading-relaxed">
                      <span className="font-semibold text-gray-700">{t.thinkingDesc}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Brain Log */}
              <div className="h-fit bg-win-gray border-2 border-t-white border-l-white border-b-black border-r-black p-4 shadow-out">
                {/* Brain Log Header */}
                <div className="relative mb-3">
                  <div className="bg-gradient-to-r from-green-700 via-emerald-600 to-green-700 px-4 py-2.5 text-white font-gal font-bold text-base shadow-lg border-2 border-t-white border-l-white border-b-green-900 border-r-green-900 relative overflow-hidden">
                    <div className="absolute inset-0 bg-glitter opacity-20 pointer-events-none"></div>
                    <span className="relative z-10 flex items-center gap-2.5">
                      <span className="text-xl">🧠</span>
                      <span>GEMINI_LINK.EXE</span>
                      <span className="ml-auto text-xs font-pixel opacity-90 bg-white/20 px-2 py-0.5 rounded border border-white/30">
                        LOG
                      </span>
                    </span>
                  </div>
                  <div className="h-1 bg-gradient-to-r from-green-600 via-emerald-500 to-green-600"></div>
                </div>
                
                <BrainLog
                  logContent={logContent}
                  isLogActive={isLogActive}
                  analyzing={analyzing}
                  t={t}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <div className="bg-win-gray border-t border-white shadow-out px-2 py-0.5 text-xs font-pixel flex gap-4 shrink-0">
        <span className="flex-1">{t.ready}</span>
        <div className="border border-gray-400 shadow-in px-2 w-24 bg-white hidden sm:block">{t.mem}</div>
        <div className="border border-gray-400 shadow-in px-2 w-16 bg-white hidden sm:block">{t.caps}</div>
      </div>
    </div>
  );
};

