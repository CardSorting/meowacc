import React from 'react';

interface WindowProps {
  title: string;
  children: React.ReactNode;
  icon?: string;
  className?: string;
}

export const Window: React.FC<WindowProps> = ({ title, children, icon = "📁", className = "" }) => {
  return (
    <div className={`bg-win-gray p-1 shadow-out flex flex-col ${className}`}>
      {/* Title Bar - Gradient for Y2K/98 feel */}
      <div className="bg-gradient-to-r from-[#000080] via-[#1084d0] to-[#000080] px-1 py-0.5 flex items-center justify-between mb-1 select-none shrink-0">
        <div className="flex items-center gap-1.5 text-white font-bold font-gal tracking-wide text-sm">
          <span className="drop-shadow-sm">{icon}</span>
          <span className="pt-0.5">{title}</span>
        </div>
        <div className="flex gap-1">
          <button className="w-4 h-4 bg-win-gray shadow-out flex items-center justify-center text-[10px] font-pixel text-black active:shadow-in active:translate-y-[1px]">_</button>
          <button className="w-4 h-4 bg-win-gray shadow-out flex items-center justify-center text-[10px] font-pixel text-black active:shadow-in active:translate-y-[1px]">□</button>
          <button className="w-4 h-4 bg-win-gray shadow-out flex items-center justify-center text-[10px] font-pixel text-black active:shadow-in active:translate-y-[1px]">×</button>
        </div>
      </div>
      
      {/* Content Area - Updated for better responsiveness and full height filling */}
      <div className="font-gal flex-1 overflow-hidden relative flex flex-col bg-win-gray">
        {children}
      </div>
    </div>
  );
};