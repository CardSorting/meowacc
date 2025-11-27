import React from 'react';
import { Window } from './components/Window';
import { MemeStudio } from './components/MemeStudio';

function App() {
  return (
    <div className="min-h-screen p-2 md:p-6 flex items-center justify-center relative overflow-hidden font-pixel">
      
      {/* Desktop Icons - Hidden on mobile */}
      <div className="fixed top-6 left-6 flex flex-col gap-8 z-0 pointer-events-none hidden md:flex">
         <div className="flex flex-col items-center gap-1 w-20 group pointer-events-auto cursor-pointer">
            <div className="text-4xl filter drop-shadow-md mb-1 transition-transform group-active:translate-y-1">💻</div>
            <span className="text-white bg-[#008080] text-xs px-1 dotted-border shadow-sm">My Computer</span>
         </div>
         <div className="flex flex-col items-center gap-1 w-20 group pointer-events-auto cursor-pointer">
            <div className="text-4xl filter drop-shadow-md mb-1 transition-transform group-active:translate-y-1">🗑️</div>
            <span className="text-white bg-[#008080] text-xs px-1 dotted-border shadow-sm">Recycle Bin</span>
         </div>
         <div className="flex flex-col items-center gap-1 w-20 group pointer-events-auto cursor-pointer">
            <div className="text-4xl filter drop-shadow-md mb-1 transition-transform group-active:translate-y-1">🌐</div>
            <span className="text-white bg-[#008080] text-xs px-1 dotted-border shadow-sm">Internet</span>
         </div>
      </div>

      <div className="max-w-5xl w-full z-10 h-[92vh] md:h-[85vh] flex flex-col">
        <Window title="Meme Studio 2000" icon="🎨" className="h-full">
          <MemeStudio />
        </Window>
      </div>

      {/* Taskbar */}
      <div className="fixed bottom-0 left-0 right-0 h-8 bg-win-gray shadow-out flex items-center px-1 gap-1 z-50">
          <button className="flex items-center gap-1 px-2 py-0.5 bg-win-gray shadow-out active:shadow-in font-bold text-sm hover:brightness-110 active:translate-y-[1px]">
              <span className="font-gal italic font-black">🪟 Start</span>
          </button>
          <div className="w-[2px] h-6 bg-gray-400 mx-1 shadow-in"></div>
          <div className="flex-1"></div>
          <div className="bg-win-gray shadow-in px-3 py-0.5 text-xs flex items-center gap-2">
            <span className="w-4 h-4">🔈</span>
            <span className="hidden sm:inline">11:59 PM</span>
          </div>
      </div>
    </div>
  );
}

export default App;