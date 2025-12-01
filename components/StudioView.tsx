import React from 'react';
import { Y2KButton } from './Y2KButton';
import { ImagePreview } from './ImagePreview';
import { BrainLog } from './BrainLog';
import { ModeSelector, ModeType, InfographicVariant } from './ModeSelector';
import { MangaPanelConfig, MangaPanelConfig as MangaPanelConfigType } from './MangaPanelConfig';
import { playClick } from '../services/audio';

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
        <div className="flex-1 bg-white p-2 md:p-4 overflow-y-auto flex flex-col gap-4 relative">
          <div className="absolute inset-0 bg-glitter opacity-30 pointer-events-none"></div>

          <div className="z-10 flex flex-col lg:flex-row gap-4 h-full">
            <ImagePreview
              preview={preview}
              fileInputRef={fileInputRef}
              onFileChange={onFileChange}
              t={t}
            />

            {/* Controls Pane */}
            <div className="lg:w-80 flex flex-col gap-4 bg-win-gray border-2 border-t-white border-l-white border-b-black border-r-black p-2 shadow-out h-fit">
              <div className="bg-gradient-to-r from-purple-700 to-pink-600 px-2 py-1 text-white font-gal font-bold text-sm shadow-sm">
                {t.systemProperties}
              </div>

              {/* Mode Selector */}
              <ModeSelector
                mode={mode}
                variant={variant}
                onModeChange={onModeChange}
                onVariantChange={onVariantChange}
                logContent={logContent}
                prompt={prompt}
                t={t}
              />

              {/* Manga Panel Configuration (only shown in manga-panel mode) */}
              {mode === 'manga-panel' && mangaPanelConfig && onMangaPanelConfigChange && (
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
              )}

              {/* Prompt Logic */}
              <div className="flex flex-col gap-2 p-2 border-2 border-inset border-gray-400 bg-[#fbfbfb]">
                <label className="font-pixel font-bold">{t.step2Title}</label>
                <button
                  disabled={!preview || analyzing}
                  onClick={onAnalyze}
                  className={`
                    w-full py-3 px-2 border-2 font-gal font-bold text-sm flex items-center justify-center gap-2 transition-all
                    ${!preview
                      ? 'bg-gray-200 border-gray-400 text-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-gal-pink to-gal-light border-t-white border-l-white border-b-gray-600 border-r-gray-600 shadow-out hover:brightness-110 active:shadow-in active:translate-y-[1px] text-black'}
                  `}
                >
                  {analyzing ? (
                    <>
                      <span className="animate-spin">⚙️</span>
                      <span>{t.reading}</span>
                    </>
                  ) : !preview ? (
                    <span>{t.uploadFirst}</span>
                  ) : (
                    <span>{t.autoWritePrompt}</span>
                  )}
                </button>
                <p className="text-[10px] text-gray-500 font-pixel text-center">
                  {t.thinkingDesc}
                </p>
              </div>

              <BrainLog
                logContent={logContent}
                isLogActive={isLogActive}
                analyzing={analyzing}
                t={t}
              />

              {/* Action Buttons */}
              <div className="mt-auto pt-2 border-t border-gray-300">
                <button
                  onClick={onGenerate}
                  disabled={!preview || loading || analyzing}
                  className={`
                    w-full py-2 border-2 font-pixel text-lg font-bold shadow-out active:shadow-in active:translate-y-[1px]
                    ${!preview || loading || analyzing
                      ? 'bg-gray-300 text-gray-500 border-gray-400'
                      : 'bg-win-blue text-white border-t-blue-400 border-l-blue-400 border-b-black border-r-black hover:bg-blue-800'}
                  `}
                >
                  {loading ? t.processing : t.launch}
                </button>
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

