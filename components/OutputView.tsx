import React from 'react';
import { Y2KButton } from './Y2KButton';
import { RetroLoader } from './RetroLoader';
import { ExportWizard } from './ExportWizard';
import { Language } from '../utils/translations';

interface OutputViewProps {
  generatedImage: string | null;
  loading: boolean;
  error: string | null;
  onStartOver: () => void;
  onBackToStudio: () => void;
  language: Language;
  t: any;
}

export const OutputView: React.FC<OutputViewProps> = ({
  generatedImage,
  loading,
  error,
  onStartOver,
  onBackToStudio,
  language,
  t,
}) => {
  return (
    <div className="h-full flex flex-col font-pixel relative bg-[#f0f0f0] overflow-hidden">
      {/* Background Textures */}
      <div className="absolute inset-0 bg-glitter opacity-40 pointer-events-none z-0"></div>
      <div className="absolute inset-0 bg-pattern-grid bg-grid-sm opacity-10 pointer-events-none z-0"></div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden flex flex-col items-center p-4 z-10 justify-center">
        {generatedImage ? (
          <div className="flex flex-col items-center gap-6 max-w-2xl w-full animate-float my-auto">
            {/* Title / Movement Header */}
            <div className="text-center">
              <h2 className="font-gal font-black text-3xl md:text-5xl text-shine drop-shadow-md tracking-tighter mb-1">{t.movementTitle}</h2>
              <p className="font-pixel text-gray-500 text-xs md:text-sm tracking-widest uppercase bg-white/50 px-2 rounded-full inline-block">{t.movementSubtitle}</p>
            </div>

            {/* Image Frame */}
            <div className="relative group w-auto inline-block mx-auto">
              <div className="absolute -inset-1 bg-gradient-to-r from-gal-pink via-purple-400 to-gal-mint rounded-sm opacity-50 blur-sm group-hover:opacity-80 transition-opacity duration-700 animate-pulse"></div>

              <div className="relative bg-win-gray p-1 border-2 border-t-white border-l-white border-b-black border-r-black shadow-out">
                <div className="border-2 border-t-black border-l-black border-b-white border-r-white p-[2px] bg-[#2a2a2a]">
                  <div className="bg-pattern-grid bg-[length:8px_8px] flex items-center justify-center overflow-hidden">
                    <img
                      src={generatedImage}
                      alt="Generated Meme"
                      className="max-h-[45vh] md:max-h-[55vh] w-auto max-w-full object-contain block shadow-[0_0_15px_rgba(0,0,0,0.5)]"
                    />
                  </div>
                </div>
              </div>
            </div>

            <ExportWizard generatedImage={generatedImage} t={t} />

            <button
              onClick={onStartOver}
              className="text-xs text-gray-500 underline hover:text-gal-pink font-pixel mt-1"
            >
              {t.startNew}
            </button>
          </div>
        ) : (
          <div className="w-full flex flex-col items-center justify-center gap-4">
            {loading && <RetroLoader language={language} />}

            {error && !loading && (
              <div className="bg-red-100 border-2 border-red-500 p-4 max-w-sm text-center shadow-out">
                <div className="font-bold text-red-600 mb-1">{t.errorTitle}</div>
                <div className="text-xs text-red-800">{error}</div>
                <Y2KButton onClick={onBackToStudio} className="mt-2 w-full justify-center">
                  {t.tryAgain}
                </Y2KButton>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

