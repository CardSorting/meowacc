import React from 'react';

interface WindowProps {
  title: string;
  children: React.ReactNode;
  icon?: string;
  className?: string;
}

export const Window: React.FC<WindowProps> = ({ title, children, icon = "📁", className = "" }) => {
  return (
    <div className={`bg-win-gray p-1 shadow-out flex flex-col relative ${className}`}>
      {/* Title Bar - Gradient for Y2K/98 feel with subtle shine */}
      <div className="bg-gradient-to-r from-[#000080] via-[#1084d0] to-[#000080] px-1 py-0.5 flex items-center justify-between mb-1 select-none shrink-0 relative overflow-hidden">
        {/* Subtle shine effect on title bar */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-30 animate-shine" style={{ backgroundSize: '200% 100%' }}></div>
        
        <div className="flex items-center gap-1.5 text-white font-bold font-gal tracking-wide text-sm relative z-10">
          <span className="drop-shadow-sm text-base">{icon}</span>
          <span className="pt-0.5">{title}</span>
        </div>
        <div className="flex gap-1 relative z-10">
          <button className="w-4 h-4 bg-win-gray shadow-out flex items-center justify-center text-[10px] font-pixel text-black active:shadow-in active:translate-y-[1px] hover:brightness-110 transition-all">_</button>
          <button className="w-4 h-4 bg-win-gray shadow-out flex items-center justify-center text-[10px] font-pixel text-black active:shadow-in active:translate-y-[1px] hover:brightness-110 transition-all">□</button>
          <button className="w-4 h-4 bg-win-gray shadow-out flex items-center justify-center text-[10px] font-pixel text-black active:shadow-in active:translate-y-[1px] hover:brightness-110 transition-all">×</button>
        </div>
      </div>
      
      {/* Content Area - Updated for better responsiveness and full height filling */}
      <div className="font-gal flex-1 overflow-hidden relative flex flex-col bg-win-gray">
        {children}
      </div>
    </div>
  );
};