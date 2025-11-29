
import React, { useState, useEffect } from 'react';

export const RetroLoader: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("Initializing magic...");

  // Bespoke "magical" status messages for immersion
  const messages = [
    "Reading aura...",
    "Injecting kawaii particles...",
    "Synthesizing nekomimi...",
    "Aligning chakras with Gemini...",
    "Applying glitter filter...",
    "Reticulating splines...",
    "Optimizing cuteness...",
    "Generating sparkles...",
    "Meowing at the server...",
    "Finalizing transformation..."
  ];

  useEffect(() => {
    // Simulate non-linear progress for a "real" computing feel
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 98) return 98; // Wait for actual completion
        // Random jump
        const jump = Math.random() * 5;
        // Slow down as we get closer
        const slowdown = prev > 80 ? 0.2 : 1;
        return Math.min(prev + (jump * slowdown), 98);
      });
    }, 200);

    // Cycle status messages
    const messageInterval = setInterval(() => {
      setStatusText(messages[Math.floor(Math.random() * messages.length)]);
    }, 1200);

    return () => {
      clearInterval(progressInterval);
      clearInterval(messageInterval);
    };
  }, []);

  return (
    <div className="relative w-full max-w-sm mx-auto font-pixel">
      {/* Container - Windows Dialog Style */}
      <div className="bg-win-gray border-2 border-t-white border-l-white border-b-black border-r-black p-1 shadow-out">
        
        {/* Title Bar */}
        <div className="bg-gradient-to-r from-gal-pink to-gal-purple px-2 py-1 flex items-center justify-between mb-4 shadow-sm">
          <span className="text-white font-bold tracking-wide text-xs">Magic_Wand.exe</span>
          <div className="flex gap-1">
            <div className="w-3 h-3 bg-gray-300 border border-gray-500"></div>
          </div>
        </div>

        {/* Inner Content */}
        <div className="px-4 py-6 flex flex-col items-center">
            
            {/* Animated Pixel Cat Area */}
            <div className="relative w-32 h-32 mb-6 flex items-center justify-center">
                {/* Background Glow */}
                <div className="absolute inset-0 bg-gal-pink/30 blur-xl animate-pulse rounded-full"></div>
                
                {/* SVG Pixel Cat */}
                <svg 
                    viewBox="0 0 32 32" 
                    className="w-24 h-24 drop-shadow-lg animate-bounce" 
                    style={{ animationDuration: '2s', shapeRendering: 'crispEdges' }}
                >
                    {/* Cat Body (White) */}
                    <path fill="#FFFFFF" d="M10 10h2v-4h2v4h4v-4h2v4h2v8h-12v-8z M8 18h16v10h-16z" />
                    {/* Outline (Black) */}
                    <path fill="#000000" fillOpacity="0.8" d="M10 10h-2v8h-2v10h2v2h16v-2h2v-10h-2v-8h-2v4h-4v-4h-2v4h-2v-4z M13 21h2v2h-2z M17 21h2v2h-2z M15 24h2v2h-2z M20 23h2v1h-2z M10 23h2v1h-2z" />
                    {/* Cheeks (Pink) */}
                    <path fill="#FF69B4" d="M9 22h2v1h-2z M21 22h2v1h-2z" />
                </svg>

                {/* Sparkling particles */}
                <div className="absolute top-0 right-0 text-xl animate-ping opacity-75" style={{ animationDuration: '1.5s' }}>✨</div>
                <div className="absolute bottom-4 left-0 text-lg animate-spin-slow opacity-60">✨</div>
            </div>

            {/* Typography */}
            <h3 className="font-gal font-bold text-xl text-gal-pink mb-2 animate-pulse text-center">
                Creating Magic...
            </h3>
            
            {/* Status Line */}
            <div className="w-full text-xs text-gray-600 mb-1 flex justify-between">
                <span>{statusText}</span>
                <span>{Math.floor(progress)}%</span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-5 bg-white border-2 border-inset border-gray-500 p-0.5 relative overflow-hidden">
                {/* Bar Fill */}
                <div 
                    className="h-full bg-gradient-to-r from-gal-pink via-gal-light to-gal-pink transition-all duration-300 ease-out"
                    style={{ width: `${progress}%` }}
                >
                    {/* Animated Shine Effect on Bar */}
                    <div className="w-full h-full absolute top-0 left-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.5)_50%,transparent_100%)] animate-shine opacity-50"></div>
                </div>
                
                {/* Grid Overlay for Retro Feel */}
                <div className="absolute inset-0 bg-[url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAAECAYAAACp8Z5+AAAAIklEQVQIW2NkQAKrVq36zwjjgzjwqoAoQBSG80GUgIiDCAA1ywsJ/Fw2+AAAAABJRU5ErkJggg==')] opacity-20 pointer-events-none"></div>
            </div>

        </div>
      </div>
    </div>
  );
};
