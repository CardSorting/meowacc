import React from 'react';
import { Y2KButton } from './Y2KButton';
import { playHover } from '../services/audio';

interface ImagePreviewProps {
  preview: string | null;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  t: any;
}

export const ImagePreview: React.FC<ImagePreviewProps> = ({
  preview,
  fileInputRef,
  onFileChange,
  t,
}) => {
  return (
    <div className="flex-1 flex flex-col gap-2 min-h-[300px]">
      <div className="font-gal font-bold text-gal-pink flex items-center gap-2">
        <span className="text-xl">📸</span>
        <span>{t.step1Title}</span>
      </div>

      <div className="flex-1 relative p-[4px] bg-gradient-to-r from-gal-pink via-purple-300 to-gal-mint shadow-in rounded-sm">
        <div className="absolute inset-0 bg-glitter opacity-50 pointer-events-none"></div>

        <div
          className="w-full h-full bg-gray-800 border-2 border-gray-600 shadow-inner relative group cursor-pointer overflow-hidden flex items-center justify-center bg-stripes bg-[length:20px_20px]"
          onClick={() => fileInputRef.current?.click()}
          onMouseEnter={playHover}
        >
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept="image/*"
            onChange={onFileChange}
          />

          {preview ? (
            <img
              src={preview}
              alt="Preview"
              className="max-w-full max-h-[40vh] md:max-h-full object-contain pointer-events-none"
            />
          ) : (
            <div className="text-center p-6 bg-win-gray border-2 border-t-white border-l-white border-b-black border-r-black shadow-out relative z-10">
              <div className="text-4xl mb-2 animate-bounce">🖼️</div>
              <p className="font-pixel mb-2">{t.doubleClickUpload}</p>
              <Y2KButton variant="secondary" className="mx-auto">{t.browse}</Y2KButton>
            </div>
          )}

          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-center justify-center z-20">
            <span className="text-white font-pixel text-lg drop-shadow-md">{t.clickToChange}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

