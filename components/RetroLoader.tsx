import React, { useState, useEffect } from 'react';
import { Language, translations } from '../utils/translations';

interface RetroLoaderProps {
  language: Language;
}

export const RetroLoader: React.FC<RetroLoaderProps> = ({ language }) => {
  const t = translations[language];
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState(t.initializing);

  useEffect(() => {
    setStatusText(t.initializing);
  }, [language, t.initializing]);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 99) return 99;
        // Non-linear progress simulation
        const jump = Math.random() * 3;
        const slowdown = prev > 85 ? 0.1 : 1;
        return Math.min(prev + (jump * slowdown), 99);
      });
    }, 150);

    const messageInterval = setInterval(() => {
      setStatusText(t.loaderMessages[Math.floor(Math.random() * t.loaderMessages.length)]);
    }, 2000);

    return () => {
      clearInterval(progressInterval);
      clearInterval(messageInterval);
    };
  }, [language, t.loaderMessages]);

  return (
    <div className="relative w-full max-w-sm mx-auto font-pixel transform transition-transform hover:scale-105 duration-500">
      {/* Container - Windows Dialog Style with Magical Glow */}
      <div className="bg-win-gray border-2 border-t-white border-l-white border-b-black border-r-black p-1 shadow-[0_0_25px_rgba(255,105,180,0.5)] relative overflow-hidden">
        
        {/* Holographic Sheen Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/20 to-transparent opacity-40 pointer-events-none animate-shine" style={{ backgroundSize: '200% 200%' }}></div>

        {/* Title Bar */}
        <div className="bg-gradient-to-r from-gal-pink via-purple-500 to-blue-400 px-2 py-1 flex items-center justify-between mb-4 shadow-sm z-10 relative">
          <span className="text-white font-bold tracking-wide text-xs flex items-center gap-2 drop-shadow-md">
            <span className="animate-spin-slow">✨</span> 
            {t.magicWandExe}
          </span>
          <div className="flex gap-1">
            <button className="w-3 h-3 bg-gray-300 border border-gray-500 shadow-in active:bg-gray-400"></button>
          </div>
        </div>

        {/* Inner Content */}
        <div className="px-4 py-8 flex flex-col items-center relative z-10">
            
            {/* Magical Animation Area */}
            <div className="relative w-40 h-40 mb-6 flex items-center justify-center">
                {/* Rotating Magic Circle (Background) */}
                <div className="absolute inset-0 flex items-center justify-center opacity-30 animate-spin-slow">
                    <svg viewBox="0 0 100 100" className="w-full h-full stroke-gal-pink fill-none stroke-[0.5]">
                        <circle cx="50" cy="50" r="48" strokeDasharray="4 4" />
                        <rect x="25" y="25" width="50" height="50" transform="rotate(45 50 50)" />
                        <circle cx="50" cy="50" r="30" />
                        <path d="M50 2 L98 50 L50 98 L2 50 Z" />
                    </svg>
                </div>

                {/* Inner Glow */}
                <div className="absolute inset-0 bg-gal-pink/20 blur-2xl animate-pulse rounded-full"></div>
                
                {/* Pixel Cat Floating */}
                <div className="animate-float relative z-10">
                    <svg 
                        viewBox="0 0 32 32" 
                        className="w-24 h-24 drop-shadow-xl" 
                        style={{ shapeRendering: 'crispEdges' }}
                    >
                        <defs>
                            <filter id="glow">
                                <feGaussianBlur stdDeviation="0.5" result="coloredBlur"/>
                                <feMerge>
                                    <feMergeNode in="coloredBlur"/>
                                    <feMergeNode in="SourceGraphic"/>
                                </feMerge>
                            </filter>
                        </defs>
                        {/* Body */}
                        <path fill="#FFFFFF" d="M10 10h2v-4h2v4h4v-4h2v4h2v8h-12v-8z M8 18h16v10h-16z" filter="url(#glow)" />
                        {/* Outline */}
                        <path fill="#2D0036" d="M10 10h-2v8h-2v10h2v2h16v-2h2v-10h-2v-8h-2v4h-4v-4h-2v4h-2v-4z M13 21h2v2h-2z M17 21h2v2h-2z M15 24h2v2h-2z M20 23h2v1h-2z M10 23h2v1h-2z" />
                        {/* Cheeks */}
                        <path fill="#FF69B4" d="M9 22h2v1h-2z M21 22h2v1h-2z" className="animate-pulse" />
                        {/* Eyes (Blinking) */}
                        <g className="animate-blink">
                             <rect x="11" y="19" width="2" height="2" fill="#2D0036" />
                             <rect x="19" y="19" width="2" height="2" fill="#2D0036" />
                        </g>
                    </svg>
                </div>

                {/* Floating Particles */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {[...Array(6)].map((_, i) => (
                         <div 
                            key={i}
                            className="absolute text-yellow-300 text-xs animate-float"
                            style={{ 
                                left: `${10 + Math.random() * 80}%`, 
                                top: `${10 + Math.random() * 80}%`,
                                animationDelay: `${Math.random() * 2}s`,
                                animationDuration: `${2 + Math.random() * 2}s`,
                                opacity: 0.6 + Math.random() * 0.4
                            }}
                         >
                             ✦
                         </div>
                    ))}
                </div>
            </div>

            {/* Typography */}
            <h3 className="font-gal font-black text-xl text-transparent bg-clip-text bg-gradient-to-r from-gal-pink to-purple-600 mb-2 animate-pulse text-center drop-shadow-sm tracking-tight">
                {t.creatingMagic}
            </h3>
            
            {/* Status Line with Typing Cursor */}
            <div className="w-full h-7 flex justify-between items-center text-xs text-gray-800 mb-1 font-mono bg-white/70 px-2 rounded-sm border border-white shadow-inner">
                <span className="truncate flex items-center gap-1.5 w-full">
                    <span className="text-gal-pink font-bold shrink-0">root@magic:~$</span> 
                    <span className="truncate">{statusText}</span>
                    <span className="w-1.5 h-3 bg-gal-pink animate-blink ml-auto shrink-0"></span>
                </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-6 bg-gray-200 border-2 border-inset border-gray-500 p-0.5 relative overflow-hidden shadow-inner group">
                {/* Bar Fill */}
                <div 
                    className="h-full bg-gradient-to-r from-gal-pink via-purple-400 to-gal-pink transition-all duration-300 ease-out flex items-center justify-center overflow-hidden relative"
                    style={{ width: `${progress}%` }}
                >
                    {/* Stripes Pattern */}
                    <div className="absolute inset-0 bg-[length:15px_15px] bg-[linear-gradient(45deg,rgba(255,255,255,.3)_25%,transparent_25%,transparent_50%,rgba(255,255,255,.3)_50%,rgba(255,255,255,.3)_75%,transparent_75%,transparent)] animate-[progress_1s_linear_infinite]"></div>
                    
                    {/* Glare */}
                    <div className="absolute top-0 left-0 right-0 h-[40%] bg-white/40"></div>
                </div>
                
                {/* Percent Text Overlay (Mix-blend mode for readability) */}
                <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-black mix-blend-overlay">
                    {Math.floor(progress)}%
                </div>
            </div>

        </div>
      </div>
    </div>
  );
};
