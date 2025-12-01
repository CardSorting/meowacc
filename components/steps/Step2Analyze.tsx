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
  return (
    <div className="flex flex-col gap-4 max-w-5xl mx-auto w-full">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-4">
        {/* Analysis Section */}
        <div className="flex flex-col bg-white border border-gray-400 shadow-sm h-fit">
          <div className="bg-[#c0c0c0] border-b border-gray-500 px-3 py-1.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm">✨</span>
              <span className="font-pixel font-bold text-sm text-gray-800">{t.step2Title}</span>
            </div>
            <span className="text-xs font-pixel text-gray-600">Step 2 of {totalSteps}</span>
          </div>
          
          <div className="flex flex-col gap-3 p-3">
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
                w-full py-3 px-3 border border-gray-400 font-pixel font-bold text-sm flex items-center justify-center gap-2 transition-all
                ${!preview || analyzing
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 text-white border-blue-700 hover:bg-blue-700 active:bg-blue-800'}
              `}
            >
              {analyzing ? (
                <>
                  <span className="animate-spin">⚙️</span>
                  <span>{t.reading}</span>
                </>
              ) : (
                <>
                  <span>✨</span>
                  <span>{t.autoWritePrompt}</span>
                </>
              )}
            </button>
            
            <div className="text-center px-2">
              <p className="text-[10px] text-gray-600 font-pixel">
                {t.thinkingDesc}
              </p>
            </div>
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

