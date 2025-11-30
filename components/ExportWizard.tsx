import React from 'react';
import { useSharing } from '../hooks/useSharing';

interface ExportWizardProps {
  generatedImage: string | null;
  t: any;
}

export const ExportWizard: React.FC<ExportWizardProps> = ({ generatedImage, t }) => {
  const { handleDownload, handleTwitterShare, handleShare, handleInstaShare } = useSharing();

  return (
    <div className="bg-win-gray shadow-out p-1 w-full max-w-lg animate-float" style={{ animationDelay: '0.5s' }}>
      <div className="bg-gradient-to-r from-gal-pink to-gal-purple px-2 py-1 flex items-center gap-2 mb-1">
        <span className="font-gal font-bold text-white text-sm">{t.exportWizard}</span>
      </div>
      <div className="bg-white border-2 border-inset border-gray-400 p-4 flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => handleDownload(generatedImage)}
            className="col-span-2 flex items-center justify-center gap-2 bg-win-gray border-2 border-t-white border-l-white border-b-black border-r-black active:border-t-black active:border-l-black active:border-b-white active:border-r-white p-3 hover:bg-gray-100 transition-colors group"
          >
            <span className="text-2xl group-active:scale-95 transition-transform">💾</span>
            <div className="text-left leading-tight">
              <div className="font-bold font-pixel text-lg">{t.saveImage}</div>
              <div className="text-xs text-gray-500 font-pixel">{t.saveLocal}</div>
            </div>
          </button>

          <button
            onClick={() => handleTwitterShare(t.shareMessage, t.twitterAttach)}
            className="flex items-center justify-center gap-2 bg-[#1DA1F2] text-white border-2 border-t-white border-l-white border-b-black border-r-black active:border-t-black active:border-l-black active:border-b-white active:border-r-white p-2 hover:brightness-110 active:translate-y-px"
          >
            <span className="text-xl">🐦</span>
            <div className="text-left leading-tight">
              <div className="font-bold font-pixel">{t.postToX}</div>
              <div className="text-[10px] opacity-90 font-pixel">{t.attachManually}</div>
            </div>
          </button>

          <button
            onClick={() => handleInstaShare(generatedImage, t)}
            className="flex items-center justify-center gap-2 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 text-white border-2 border-t-white border-l-white border-b-black border-r-black active:border-t-black active:border-l-black active:border-b-white active:border-r-white p-2 hover:brightness-110 active:translate-y-px"
          >
            <span className="text-xl">📸</span>
            <div className="text-left leading-tight">
              <div className="font-bold font-pixel">{t.postToInsta}</div>
              <div className="text-[10px] opacity-90 font-pixel">{t.mobileOnly}</div>
            </div>
          </button>

          <button
            onClick={() => handleShare(generatedImage, t)}
            className="col-span-2 md:col-span-2 flex items-center justify-center gap-2 bg-gal-mint text-black border-2 border-t-white border-l-white border-b-black border-r-black active:border-t-black active:border-l-black active:border-b-white active:border-r-white p-2 hover:brightness-110 active:translate-y-px"
          >
            <span className="text-xl">📱</span>
            <div className="text-left leading-tight">
              <div className="font-bold font-pixel">{t.shareSystem}</div>
              <div className="text-[10px] opacity-75 font-pixel">{t.nativeMenu}</div>
            </div>
          </button>
        </div>

        <div className="bg-[#ffebf5] border border-gal-pink p-2 text-center">
          <p className="font-gal text-xs text-gal-pink font-bold">
            {t.shareTip}
          </p>
        </div>
      </div>
    </div>
  );
};

