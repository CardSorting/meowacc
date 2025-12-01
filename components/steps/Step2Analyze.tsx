import React from 'react';
import { BrainLog } from '../BrainLog';

interface Step2AnalyzeProps {
  preview: string | null;
  analyzing: boolean;
  logContent: string;
  isLogActive: boolean;
  onAnalyze: () => void;
  totalSteps: number;
  t: any;
}

export const Step2Analyze: React.FC<Step2AnalyzeProps> = ({
  preview,
  analyzing,
  logContent,
  isLogActive,
  onAnalyze,
  totalSteps,
  t,
}) => {
  const isStepComplete = !!logContent && !analyzing;
  const hasStarted = analyzing || isStepComplete;

  return (
    <div className="flex flex-col gap-2 max-w-5xl mx-auto w-full">
      {/* Step Header with Instructions */}
      <div className="bg-white border border-gray-400 shadow-sm p-2">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-1.5">
            <span className="text-base">✨</span>
            <span className="font-pixel font-bold text-sm text-gray-800">{t.step2Title}</span>
            {isStepComplete && (
              <span className="text-green-600 font-pixel text-[10px]">✓ Complete</span>
            )}
            {analyzing && (
              <span className="text-blue-600 font-pixel text-[10px] animate-pulse">Analyzing...</span>
            )}
          </div>
          <span className="text-[10px] font-pixel text-gray-600 bg-gray-100 px-1.5 py-0.5 rounded">Step 2 of {totalSteps}</span>
        </div>
        <p className="text-[10px] font-pixel text-gray-600 leading-tight">
          {analyzing 
            ? 'AI is analyzing your image and generating the perfect transformation prompt...'
            : isStepComplete
            ? 'Analysis complete! Review the results and proceed to generation.'
            : 'Click the button below to analyze your image. This will generate an optimized prompt for transformation.'}
        </p>
      </div>

      {/* Brain Log - Primary Focus on Top */}
      <div className="bg-white border-2 border-gray-500 shadow-lg">
        <div className="bg-gradient-to-r from-green-700 to-green-600 border-b border-green-800 px-2 py-1 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="text-sm">🧠</span>
            <span className="font-pixel font-bold text-xs text-white">GEMINI_LINK.EXE</span>
            {analyzing && (
              <span className="text-[9px] text-green-200 font-pixel animate-pulse ml-1.5">ACTIVE</span>
            )}
          </div>
          <div className={`w-2.5 h-2.5 rounded-full border-2 ${analyzing ? 'bg-green-400 border-green-300 animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.8)]' : 'bg-gray-500 border-gray-400'}`}></div>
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

      {/* AI Analysis Section - Below Brain Log */}
      <div className="flex flex-col bg-white border border-gray-400 shadow-sm">
        <div className="bg-[#c0c0c0] border-b border-gray-500 px-2 py-1 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="text-xs">✨</span>
            <span className="font-pixel font-bold text-xs text-gray-800">AI Analysis</span>
          </div>
          {isStepComplete && (
            <span className="text-[9px] text-green-600 font-pixel">✓ Done</span>
          )}
        </div>
        
        <div className="flex flex-col gap-2 p-2">
          {!preview && (
            <div className="text-center py-1.5 px-2 bg-yellow-50 border border-yellow-300">
              <p className="text-[9px] text-yellow-800 font-pixel font-semibold">
                {t.uploadFirst}
              </p>
            </div>
          )}
          
          <button
            disabled={!preview || analyzing}
            onClick={onAnalyze}
            className={`
              w-full py-2 px-2.5 border border-gray-400 font-pixel font-bold text-xs flex items-center justify-center gap-1.5 transition-all relative overflow-hidden
              ${!preview || analyzing
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-blue-600 text-white border-blue-700 hover:bg-blue-700 active:bg-blue-800 shadow-md hover:shadow-lg'}
            `}
          >
            {analyzing && (
              <span className="absolute inset-0 bg-blue-700/20 animate-pulse"></span>
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              {analyzing ? (
                <>
                  <span className="animate-spin text-xs">⚙️</span>
                  <span>{t.reading}</span>
                </>
              ) : (
                <>
                  <span>✨</span>
                  <span>{t.autoWritePrompt}</span>
                </>
              )}
            </span>
          </button>
          
          <div className="text-center px-1.5">
            <p className="text-[8px] text-gray-600 font-pixel leading-tight">
              {t.thinkingDesc}
            </p>
          </div>

          {isStepComplete && (
            <div className="p-1.5 bg-green-50 border border-green-200 rounded">
              <p className="text-[8px] font-pixel text-green-800 text-center">
                ✓ Analysis complete!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

