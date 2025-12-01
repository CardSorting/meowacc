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
    <div className="flex flex-col gap-4 max-w-5xl mx-auto w-full">
      {/* Step Header with Instructions */}
      <div className="bg-white border border-gray-400 shadow-sm p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-lg">✨</span>
            <span className="font-pixel font-bold text-base text-gray-800">{t.step2Title}</span>
            {isStepComplete && (
              <span className="text-green-600 font-pixel text-sm">✓ Complete</span>
            )}
            {analyzing && (
              <span className="text-blue-600 font-pixel text-sm animate-pulse">Analyzing...</span>
            )}
          </div>
          <span className="text-xs font-pixel text-gray-600 bg-gray-100 px-2 py-1 rounded">Step 2 of {totalSteps}</span>
        </div>
        <p className="text-xs font-pixel text-gray-600 mb-3">
          {analyzing 
            ? 'AI is analyzing your image and generating the perfect transformation prompt...'
            : isStepComplete
            ? 'Analysis complete! Review the results and proceed to generation.'
            : 'Click the button below to analyze your image. This will generate an optimized prompt for transformation.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-4">
        {/* Analysis Section */}
        <div className="flex flex-col bg-white border border-gray-400 shadow-sm h-fit">
          <div className="bg-[#c0c0c0] border-b border-gray-500 px-3 py-1.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm">✨</span>
              <span className="font-pixel font-bold text-sm text-gray-800">AI Analysis</span>
            </div>
            {isStepComplete && (
              <span className="text-[10px] text-green-600 font-pixel">✓ Done</span>
            )}
          </div>
          
          <div className="flex flex-col gap-3 p-4">
            {!preview && (
              <div className="text-center py-2 px-2 bg-yellow-50 border border-yellow-300">
                <p className="text-[10px] text-yellow-800 font-pixel font-semibold">
                  {t.uploadFirst}
                </p>
              </div>
            )}
            
            <button
              disabled={!preview || analyzing}
              onClick={onAnalyze}
              className={`
                w-full py-4 px-4 border border-gray-400 font-pixel font-bold text-base flex items-center justify-center gap-2 transition-all relative overflow-hidden
                ${!preview || analyzing
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 text-white border-blue-700 hover:bg-blue-700 active:bg-blue-800 shadow-md hover:shadow-lg'}
              `}
            >
              {analyzing && (
                <span className="absolute inset-0 bg-blue-700/20 animate-pulse"></span>
              )}
              <span className="relative z-10 flex items-center gap-2">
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
            
            <div className="text-center px-2">
              <p className="text-[10px] text-gray-600 font-pixel">
                {t.thinkingDesc}
              </p>
            </div>

            {isStepComplete && (
              <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded">
                <p className="text-[10px] font-pixel text-green-800 text-center">
                  ✓ Analysis complete! Ready to proceed.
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

