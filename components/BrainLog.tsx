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
        flex flex-col border-2 border-inset border-gray-600 bg-black p-2 h-40 md:h-48 relative group overflow-hidden
        ${isLogActive ? 'opacity-100' : 'opacity-70 grayscale'}
      `}
    >
      <div
        ref={logContainerRef}
        className="flex-1 overflow-y-auto font-pixel text-xs text-green-500 font-mono leading-tight whitespace-pre-wrap scrollbar-thin scrollbar-thumb-green-900 scrollbar-track-black"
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

