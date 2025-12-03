import React from 'react';
import { ImagePreview } from '../ImagePreview';

interface Step1UploadProps {
  preview: string | null;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  totalSteps: number;
  t: any;
}

export const Step1Upload: React.FC<Step1UploadProps> = ({
  preview,
  fileInputRef,
  onFileChange,
  totalSteps,
  t,
}) => {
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
          Upload your source image. Once complete, proceed to analysis.
        </p>
      </div>

      {/* Image Upload */}
      <div className="bg-white border border-gray-400 shadow-sm max-w-2xl mx-auto">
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
    </div>
  );
};

