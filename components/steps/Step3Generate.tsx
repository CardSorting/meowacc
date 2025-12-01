import React from 'react';
import { BrainLog } from '../BrainLog';

interface Step3GenerateProps {
  preview: string | null;
  loading: boolean;
  analyzing: boolean;
  logContent: string;
  isLogActive: boolean;
  onGenerate: () => void;
  totalSteps: number;
  t: any;
}

export const Step3Generate: React.FC<Step3GenerateProps> = ({
  preview,
  loading,
  analyzing,
  logContent,
  isLogActive,
  onGenerate,
  totalSteps,
  t,
}) => {
  const canGenerate = !!preview && !!logContent && !analyzing;
  const isGenerating = loading;

  return (
    <div className="flex flex-col gap-4 max-w-5xl mx-auto w-full">
      {/* Step Header with Instructions */}
      <div className="bg-white border border-gray-400 shadow-sm p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-lg">🚀</span>
            <span className="font-pixel font-bold text-base text-gray-800">Generate Image</span>
            {isGenerating && (
              <span className="text-blue-600 font-pixel text-sm animate-pulse">Generating...</span>
            )}
          </div>
          <span className="text-xs font-pixel text-gray-600 bg-gray-100 px-2 py-1 rounded">Step 3 of {totalSteps}</span>
        </div>
        <p className="text-xs font-pixel text-gray-600 mb-3">
          {isGenerating
            ? 'Creating your transformed image... This may take a moment.'
            : 'Review the analysis results and click Generate to create your transformed masterpiece!'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-4">
        {/* Generate Section */}
        <div className="flex flex-col bg-white border border-gray-400 shadow-sm h-fit">
          <div className="bg-[#c0c0c0] border-b border-gray-500 px-3 py-1.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm">🚀</span>
              <span className="font-pixel font-bold text-sm text-gray-800">Final Generation</span>
            </div>
            {isGenerating && (
              <span className="text-[10px] text-blue-600 font-pixel animate-pulse">Processing...</span>
            )}
          </div>
          
          <div className="flex flex-col gap-3 p-4">
            {canGenerate && !isGenerating && (
              <div className="p-3 bg-green-50 border border-green-200">
                <p className="text-xs font-pixel text-green-800 mb-1 font-bold">
                  ✓ Ready to Generate!
                </p>
                <p className="text-[10px] font-pixel text-green-700">
                  All checks passed. Click the button below to create your transformed image.
                </p>
              </div>
            )}

            {!canGenerate && !isGenerating && (
              <div className="p-3 bg-yellow-50 border border-yellow-200">
                <p className="text-xs font-pixel text-yellow-800 mb-1 font-bold">
                  ⚠️ Not Ready
                </p>
                <p className="text-[10px] font-pixel text-yellow-700">
                  {!preview && 'Please upload an image first. '}
                  {!logContent && 'Please complete the analysis step first. '}
                  {analyzing && 'Please wait for analysis to complete.'}
                </p>
              </div>
            )}

            <button
              onClick={onGenerate}
              disabled={!canGenerate || isGenerating}
              className={`
                w-full py-4 border border-gray-400 font-pixel text-lg font-bold transition-all shadow-md
                ${!canGenerate || isGenerating
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-green-600 to-green-700 text-white border-green-700 hover:from-green-700 hover:to-green-800 active:from-green-800 active:to-green-900'}
              `}
            >
              {isGenerating ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="animate-spin text-xl">⚙️</span>
                  <span>{t.processing}</span>
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <span className="text-xl">🚀</span>
                  <span>{t.launch}</span>
                </span>
              )}
            </button>

            {isGenerating && (
              <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded">
                <p className="text-[10px] font-pixel text-blue-800 text-center">
                  Generating your image... Please wait.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Brain Log */}
        <div className="h-fit bg-white border border-gray-400 shadow-sm">
          <div className="bg-[#c0c0c0] border-b border-gray-500 px-3 py-1.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm">🧠</span>
              <span className="font-pixel font-bold text-sm text-gray-800">GEMINI_LINK.EXE</span>
            </div>
            <div className={`w-2 h-2 rounded-full ${analyzing ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div>
          </div>
          
          <div className="p-2">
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
  );
};

