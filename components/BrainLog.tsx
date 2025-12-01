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
        flex flex-col border-2 border-green-500/40 bg-gradient-to-b from-black via-[#03180b] to-black
        p-2 h-40 md:h-44 relative group overflow-hidden shadow-[0_0_30px_rgba(34,197,94,0.25)]
        ${isLogActive ? 'opacity-100' : 'opacity-70 grayscale'}
      `}
    >
      <div className="absolute inset-0 pointer-events-none opacity-15 bg-[radial-gradient(circle_at_top,_rgba(34,197,94,0.35),_transparent_65%)]" />
      <div className="absolute inset-x-0 top-4 h-px bg-gradient-to-r from-transparent via-green-500/40 to-transparent animate-pulse" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.04)_0%,rgba(0,0,0,0)_60%)] pointer-events-none" />
      <div
        ref={logContainerRef}
        className="relative flex-1 overflow-y-auto font-pixel text-xs text-green-200 font-mono leading-tight whitespace-pre-wrap scrollbar-thin scrollbar-thumb-green-500 scrollbar-track-black/40 pr-1"
      >
        {logContent ? (
          <>
            <span className="text-green-200 font-medium tracking-tight">{logContent}</span>
            {analyzing && <span className="animate-pulse inline-block w-2 h-4 bg-green-400 ml-1 align-middle"></span>}
          </>
        ) : (
          <span className="opacity-60 text-green-300">{t.waitingForUplink}</span>
        )}
      </div>
    </div>
  );
};

