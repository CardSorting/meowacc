import React, { useRef, useEffect } from 'react';

interface BrainLogProps {
  logContent: string;
  isLogActive: boolean;
  analyzing: boolean;
  t: any;
}

export const BrainLog: React.FC<BrainLogProps> = ({
  logContent,
  isLogActive,
  analyzing,
  t,
}) => {
  const logContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logContent]);

  return (
    <div
      className={`
        flex flex-col border-2 border-inset border-gray-600 bg-black p-1 h-40 md:h-48 relative group overflow-hidden
        ${isLogActive ? 'opacity-100' : 'opacity-70 grayscale'}
      `}
    >
      <div className="absolute top-0 left-0 right-0 bg-[#333] border-b border-gray-600 px-1 py-0.5 flex justify-between items-center z-10">
        <span className="text-[10px] text-green-500 font-pixel">{t.geminiLink}</span>
        <div className={`w-2 h-2 rounded-full ${analyzing ? 'bg-green-400 animate-pulse shadow-[0_0_5px_#4ade80]' : 'bg-red-900'}`}></div>
      </div>

      <div
        ref={logContainerRef}
        className="flex-1 overflow-y-auto font-pixel text-xs text-green-500 p-1 pt-5 font-mono leading-tight whitespace-pre-wrap scrollbar-thin scrollbar-thumb-green-900 scrollbar-track-black"
      >
        {logContent ? (
          <>
            <span className="text-shine">{logContent}</span>
            {analyzing && <span className="animate-pulse inline-block w-2 h-4 bg-green-500 ml-1 align-middle"></span>}
          </>
        ) : (
          <span className="opacity-50 text-green-800">{t.waitingForUplink}</span>
        )}
      </div>
    </div>
  );
};

