
import React, { useState, useRef, useEffect } from 'react';
import { Y2KButton } from './Y2KButton';
import { transformImage, analyzeImageStream } from '../services/gemini';
import { MemeStyle } from '../types';
import { playUpload, playMagic, playProcess, playSuccess, playError, playClick, playHover } from '../services/audio';

const styleDescriptions: Record<MemeStyle, string> = {
  [MemeStyle.ANIME_CAT_GIRL]: "Turns subject into a cute 2000s anime character with cat ears! ✨"
};

export const MemeStudio: React.FC = () => {
  const [view, setView] = useState<'studio' | 'output'>('studio');
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>("");
  
  // Streaming & Log State
  const [logContent, setLogContent] = useState<string>("");
  const [isLogActive, setIsLogActive] = useState<boolean>(false);
  const logContainerRef = useRef<HTMLDivElement>(null);

  const [loading, setLoading] = useState<boolean>(false);
  const [analyzing, setAnalyzing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<MemeStyle>(MemeStyle.ANIME_CAT_GIRL);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logContent]);

  useEffect(() => {
    // Play success sound when generation finishes
    if (view === 'output' && generatedImage && !loading) {
        playSuccess();
    }
  }, [generatedImage, view, loading]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      playUpload(); // Play sound
      setFile(selectedFile);
      setGeneratedImage(null);
      setError(null);
      setLogContent("");
      setIsLogActive(false);
      setPrompt("");
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleAnalyze = async () => {
    if (!preview) return;
    playMagic(); // Play sound
    setAnalyzing(true);
    setError(null);
    setLogContent("");
    setIsLogActive(true);
    setPrompt(""); 

    try {
      let fullResponse = "";
      await analyzeImageStream(preview, (chunk) => {
        setLogContent(prev => prev + chunk);
        fullResponse += chunk;
      });

      const parts = fullResponse.split("---FINAL_PROMPT---");
      if (parts.length > 1) {
        setPrompt(parts[1].trim());
      } else {
        setPrompt(fullResponse.slice(-100)); 
      }
    } catch (err: any) {
      playError();
      setError("Analysis module failure. Manual input required.");
      setLogContent(prev => prev + "\n\n[SYSTEM ERROR]: UPLINK_LOST");
    } finally {
      setAnalyzing(false);
    }
  };

  const handleGenerate = async () => {
    if (!preview) return;
    playProcess(); // Play sound

    setView('output');
    setLoading(true);
    setError(null);

    try {
      // Default to Anime Cat Girl logic since it is the only one left
      const finalPrompt = `Transform this image into a VIRAL SOCIAL MEDIA ANIME MANGA PANEL.
        
        CRITICAL VISUAL REQUIREMENTS:
        1. SUBJECT: Transform the main subject into a high-quality "Anime Cat Girl" (Nekomimi). Cute ears, tail, expressive eyes, "Moe-Moe" aesthetic.
        2. FORMAT: You MUST retain the layout of a Social Media Screenshot (like a Tweet or Post) but redraw the UI elements in a bubbly Y2K/Kawaii aesthetic.
        3. TEXT: You MUST include text bubbles or UI text that displays the user's prompt in BOTH ENGLISH AND JAPANESE (Bilingual).
        4. HASHTAG: You MUST display the text "#MEOWACC" prominently in the image.
        5. VIBE: Super Kawaii, sparkly, pastel colors, holographic textures, very captivating and cute.
        6. COMPOSITION: A manga panel style with a focus on the character's cute expression.
        
        USER INSTRUCTION: ${prompt}`;

      const result = await transformImage(preview, finalPrompt);
      setGeneratedImage(result);
    } catch (err: any) {
      playError();
      setError(err.message || "Unknown error occurred during transformation.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (generatedImage) {
      playClick();
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = `kawaii-meme-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleStartOver = () => {
      playClick();
      setView('studio');
      setFile(null);
      setPreview(null);
      setGeneratedImage(null);
      setPrompt("");
      setLogContent("");
      setIsLogActive(false);
  }

  // --- OUTPUT VIEW (Success Overlay) ---
  if (view === 'output') {
      return (
        <div className="h-full flex flex-col font-pixel relative">
            {/* Background Texture for Output */}
            <div className="absolute inset-0 bg-glitter opacity-50 pointer-events-none z-0"></div>

            {/* Menu Bar */}
            <div className="flex gap-4 mb-2 border-b border-win-shadow/20 pb-1 select-none text-sm text-black z-10 relative px-2">
                 <span className="underline cursor-pointer hover:bg-win-blue hover:text-white px-1" onMouseEnter={playHover} onClick={playClick}>F</span>ile
                 <span className="underline cursor-pointer hover:bg-win-blue hover:text-white px-1" onMouseEnter={playHover} onClick={playClick}>E</span>dit
                 <span className="underline cursor-pointer hover:bg-win-blue hover:text-white px-1" onMouseEnter={playHover} onClick={playClick}>V</span>iew
                 <span className="underline cursor-pointer hover:bg-win-blue hover:text-white px-1" onMouseEnter={playHover} onClick={playClick}>H</span>elp
            </div>

            {/* Main Content Area */}
            <div className="flex-1 bg-white shadow-in relative overflow-hidden flex flex-col items-center justify-center p-2 z-10 m-2 mt-0">
                
                 {/* Iridescent Background inside Viewport */}
                 <div className="absolute inset-0 bg-holo opacity-30 pointer-events-none"></div>

                {generatedImage ? (
                    <div className="relative z-10 w-full h-full flex flex-col items-center justify-center gap-4">
                        {/* Improved Image Frame */}
                        <div className="flex-1 w-full min-h-0 flex flex-col items-center justify-center p-1 md:p-4">
                            <div className="bg-win-gray p-1 shadow-out relative flex flex-col max-w-full max-h-full">
                                {/* Retro Title Bar */}
                                <div className="bg-gradient-to-r from-blue-800 to-blue-600 px-2 py-0.5 text-white font-bold font-pixel text-xs flex justify-between items-center shrink-0 mb-1 select-none">
                                    <div className="flex items-center gap-1">
                                      <span>🖼️</span>
                                      <span>image_viewer.exe</span>
                                    </div>
                                    <div className="flex gap-0.5">
                                      <span className="w-3 h-3 flex items-center justify-center bg-win-gray text-black shadow-out text-[8px] cursor-pointer hover:bg-gray-300" onClick={playClick}>_</span>
                                      <span className="w-3 h-3 flex items-center justify-center bg-win-gray text-black shadow-out text-[8px] cursor-pointer hover:bg-gray-300" onClick={playClick}>□</span>
                                      <span className="w-3 h-3 flex items-center justify-center bg-win-gray text-black shadow-out text-[8px] cursor-pointer hover:bg-red-500 hover:text-white" onClick={handleStartOver}>×</span>
                                    </div>
                                </div>

                                {/* Frame Border with Texture */}
                                <div className="bg-win-gray border-2 border-white shadow-[inset_1px_1px_0px_#808080,inset_-1px_-1px_0px_#fff] p-1 sm:p-2">
                                    {/* Inner Texture Pattern */}
                                    <div className="bg-pattern-grid bg-grid-sm bg-gray-100 p-2 sm:p-4 shadow-in h-full w-full flex items-center justify-center overflow-hidden relative">
                                        
                                         {/* Image Container - Constrained for Thumbnail/Preview feel */}
                                        <div className="relative w-full h-full flex items-center justify-center">
                                             {/* CRT Scanline Overlay */}
                                             <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 bg-[length:100%_4px,3px_100%] opacity-50"></div>
                                             
                                            <img 
                                                src={generatedImage} 
                                                alt="Result" 
                                                className="max-w-full max-h-[60vh] w-auto h-auto object-contain shadow-lg block border border-black/10" 
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="shrink-0 flex gap-4 flex-wrap justify-center pb-2">
                            <Y2KButton onClick={handleDownload} className="min-w-[140px] shadow-out font-bold">
                                💾 Save to Disk
                            </Y2KButton>
                            <Y2KButton onClick={handleStartOver} className="min-w-[140px] shadow-out">
                                ↺ New Project
                            </Y2KButton>
                        </div>
                    </div>
                ) : (
                    <div className="relative z-10 flex flex-col items-center justify-center max-w-sm w-full">
                         {/* Windows 95 Dialog */}
                         <div className="bg-win-gray shadow-out p-1 w-full">
                            <div className="bg-win-blue text-white px-1 font-bold font-gal text-sm mb-3 flex justify-between items-center">
                                <span>Processing...</span>
                                <button className="w-4 h-4 bg-win-gray shadow-out flex items-center justify-center text-[10px] text-black leading-none" onClick={handleStartOver}>×</button>
                            </div>
                            <div className="p-4 flex flex-col gap-4">
                                <div className="flex items-center gap-4">
                                    <div className="animate-spin-slow text-3xl">💿</div>
                                    <div>
                                        <div className="text-sm font-gal font-bold">Please wait...</div>
                                        <div className="text-xs text-gray-600">Gemini Nano Banana is thinking</div>
                                    </div>
                                </div>
                                
                                {/* Progress Bar */}
                                <div className="w-full h-5 bg-white shadow-in relative overflow-hidden">
                                    <div className="h-full bg-win-blue w-1/3 animate-progress flex gap-1 px-1">
                                        {[...Array(5)].map((_,i) => (
                                            <div key={i} className="h-full w-2 bg-white/20"></div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                         </div>
                    </div>
                )}
                
                {error && !loading && (
                     <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-win-gray shadow-out p-1 z-50 min-w-[300px]">
                        <div className="bg-red-700 text-white px-1 font-bold font-gal text-sm mb-2 flex justify-between items-center">
                            <span>Error</span>
                            <button onClick={() => { playClick(); setError(null); }} className="w-4 h-4 bg-win-gray shadow-out flex items-center justify-center text-[10px] text-black leading-none">×</button>
                        </div>
                        <div className="p-4 flex items-start gap-3">
                            <div className="text-3xl">❌</div>
                            <div>
                                <p className="font-gal font-bold mb-2 text-sm">Operation Failed</p>
                                <p className="text-xs font-mono mb-4 bg-white p-1 border border-gray-400 shadow-in max-h-24 overflow-y-auto">{error}</p>
                                <div className="flex justify-center">
                                    <Y2KButton onClick={() => { setView('studio'); setError(null); }} className="px-6">OK</Y2KButton>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Status Bar */}
            <div className="shrink-0 mt-1 shadow-in bg-win-gray px-2 py-0.5 text-xs font-pixel flex gap-4 text-black border-t border-win-light">
                <span className="flex-1 truncate">Status: {generatedImage ? "Ready" : (loading ? "Busy..." : "Idle")}</span>
                <span className="shadow-in px-2 w-16 hidden sm:block">CAPS</span>
                <span className="shadow-in px-2 w-16 hidden sm:block">NUM</span>
            </div>
        </div>
      )
  }

  // --- STUDIO VIEW (Explorer Style) ---
  return (
    <div className="h-full flex flex-col font-pixel">
        {/* Address Bar */}
        <div className="shrink-0 flex gap-2 items-center mb-2 px-1 flex-wrap md:flex-nowrap">
             <span className="text-sm hidden md:inline">Address</span>
             <div className="flex-1 bg-white shadow-in px-2 py-0.5 text-sm flex items-center gap-2 overflow-hidden whitespace-nowrap">
                 <span className="text-yellow-500">📁</span>
                 <span className="truncate">C:\My Documents\Meme_Studio\</span>
                 <span className="text-gal-pink font-bold truncate">{selectedStyle.toLowerCase().replace(/ /g, '_')}</span>
             </div>
             <span className="text-sm text-gray-500 cursor-pointer hover:text-black hidden md:inline" onClick={playClick}>Go</span>
        </div>

        {/* Main Content Split - Responsive Flex */}
        <div className="flex-1 flex flex-col md:flex-row gap-1 overflow-hidden">
            
            {/* LEFT PANE: FOLDERS / STYLES - Horizontal Strip on Mobile, Sidebar on Desktop */}
            <div className="w-full md:w-48 bg-white shadow-in p-2 flex flex-row md:flex-col gap-1 overflow-x-auto md:overflow-y-auto shrink-0 min-h-[50px] md:min-h-0 relative z-20">
                 <div className="font-bold text-xs mb-1 text-gray-500 px-1 hidden md:block">
                     1. Choose Style
                 </div>
                 
                 {Object.values(MemeStyle).map((style) => (
                    <div key={style} className="relative group">
                        <div 
                            onClick={() => { playClick(); setSelectedStyle(style); }}
                            onMouseEnter={playHover}
                            className={`flex items-center gap-2 px-1 py-0.5 cursor-pointer text-sm shrink-0 md:shrink whitespace-nowrap ${selectedStyle === style ? 'bg-win-blue text-white' : 'hover:underline'}`}
                        >
                            <span className="text-yellow-500 group-hover:scale-110 transition-transform">
                                {selectedStyle === style ? '📂' : '📁'}
                            </span>
                            <span>{style}</span>
                        </div>
                        
                        {/* Y2K Tooltip */}
                        <div className="hidden group-hover:block absolute left-2 top-full md:left-full md:top-0 md:ml-2 z-50 w-48 bg-[#ffffe1] text-black border border-black shadow-[2px_2px_0px_rgba(0,0,0,0.5)] p-1.5 text-xs font-pixel leading-tight pointer-events-none">
                            {styleDescriptions[style]}
                        </div>
                    </div>
                 ))}

                 <div className="mt-auto hidden md:block border-t border-gray-200 pt-2">
                    <div className="flex flex-col items-center gap-2 p-2 bg-yellow-50 border border-yellow-100 rounded text-center">
                        <div className="text-2xl animate-float">🐱</div>
                        <div className="font-gal text-xs text-black leading-tight">
                            "I will turn you into a cute cat girl!"
                        </div>
                    </div>
                 </div>
            </div>

            {/* RIGHT PANE: FILE VIEW (Main Area) */}
            <div className="flex-1 bg-white shadow-in p-0 overflow-hidden flex flex-col relative">
                {/* Header for File View */}
                <div className="bg-win-gray border-b border-win-shadow px-2 py-1 flex justify-between items-center shrink-0">
                    <span className="font-bold text-sm">Name</span>
                    <span className="text-xs text-gray-500 hidden sm:inline">Size</span>
                    <span className="text-xs text-gray-500">Type</span>
                </div>

                <div className="flex-1 overflow-y-auto p-4 bg-white relative">
                    {/* Holographic Background Gradient */}
                    <div className="absolute inset-0 bg-holo opacity-40 pointer-events-none"></div>
                    {/* Animated Glitter Background */}
                    <div className="absolute inset-0 bg-glitter opacity-30 pointer-events-none"></div>

                    {/* Content Stack - Stack on Mobile, Row on Large Screens */}
                    <div className="relative z-10 flex flex-col lg:flex-row gap-6 h-full min-h-min">
                        
                        {/* 1. Image Preview Area - CONSTRAINED TO BE THUMBNAIL SIZE */}
                        <div className="flex-1 flex flex-col gap-2">
                            <div 
                                className={`w-full h-64 lg:h-96 bg-gray-100 border-2 border-dashed relative group cursor-pointer flex items-center justify-center transition-colors ${!file ? 'hover:bg-white border-gray-300' : 'border-win-blue border-solid bg-white'}`}
                                onClick={() => { playClick(); fileInputRef.current?.click(); }}
                                onMouseEnter={playHover}
                            >
                                <input ref={fileInputRef} type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                                
                                {/* Label for step 2 */}
                                {!file && (
                                    <div className="absolute top-2 left-2 bg-win-blue text-white text-[10px] px-1 font-bold">
                                        2. UPLOAD IMAGE
                                    </div>
                                )}
                                
                                {preview ? (
                                    <div className="relative w-full h-full p-2 flex items-center justify-center overflow-hidden">
                                        <img src={preview} alt="Preview" className="max-w-full max-h-full w-auto h-auto object-contain shadow-lg" />
                                        {/* Cute overlay sticker */}
                                        <div className="absolute top-2 right-2 text-3xl animate-pulse">✨</div>
                                    </div>
                                ) : (
                                    <div className="text-center p-4">
                                        <div className="text-4xl mb-2 opacity-50 group-hover:scale-110 transition-transform">🖼️</div>
                                        <div className="font-gal font-bold text-gray-500">Double-click to add image</div>
                                    </div>
                                )}
                            </div>
                            <div className="text-xs text-gray-500 flex justify-between px-1">
                                <span className="truncate max-w-[200px]">{file ? file.name : "No file selected"}</span>
                                <span>{file ? "Image File" : ""}</span>
                            </div>
                        </div>

                        {/* 2. Properties / Controls */}
                        <div className="w-full lg:w-80 flex flex-col gap-4 pb-4 lg:pb-0">
                            
                            {/* Prompt Logic Control Center - REDESIGNED */}
                            <div className="flex flex-col gap-1.5 mt-1 bg-win-gray p-1 border border-win-shadow/50 relative">
                                {/* Label Row with Action Button */}
                                <div className="flex justify-between items-center mb-0.5">
                                    <label className="text-xs font-bold text-win-blue uppercase tracking-wider">
                                        Step 3: Magic
                                    </label>
                                </div>
                                
                                {/* The Action Button */}
                                <button 
                                    onClick={handleAnalyze} 
                                    disabled={!preview || analyzing}
                                    onMouseEnter={playHover}
                                    className={`
                                        w-full flex items-center justify-center gap-2 py-1.5 px-2 text-xs font-bold transition-all
                                        border-2 rounded-sm relative
                                        ${!preview 
                                          ? 'border-gray-400 bg-gray-100 text-gray-400 cursor-not-allowed' 
                                          : analyzing 
                                            ? 'border-win-shadow bg-gal-mint text-black cursor-wait shadow-in' 
                                            : 'border-white bg-gradient-to-b from-white to-gray-200 shadow-out active:shadow-in active:translate-y-[1px] hover:bg-white text-black'
                                        }
                                    `}
                                    title="Use Gemini AI to scan the image and write a prompt for you"
                                >
                                    <span className={`text-base ${analyzing ? 'animate-spin' : 'animate-pulse'}`}>
                                        {analyzing ? '⏳' : '🪄'}
                                    </span>
                                    <div className="flex flex-col items-start leading-none">
                                        <span>{analyzing ? "ANALYZING..." : "AUTO-WRITE PROMPT"}</span>
                                        <span className="text-[9px] font-normal opacity-70">
                                            {!preview ? '(Upload image first)' : 'Using Gemini Vision'}
                                        </span>
                                    </div>
                                </button>

                                {/* Text Input Area */}
                                <div className="relative group">
                                    <textarea 
                                        value={prompt}
                                        onChange={(e) => setPrompt(e.target.value)}
                                        className={`w-full h-20 lg:h-24 border-2 border-win-shadow shadow-in p-2 font-gal text-sm outline-none resize-none
                                            ${!preview ? 'bg-gray-100 text-gray-400' : 'bg-white focus:bg-yellow-50 focus:border-win-blue'}`}
                                        placeholder={!preview ? "Waiting for image..." : "Enter manual instructions or click 'Auto-Write' above..."}
                                        disabled={analyzing}
                                    />
                                    {analyzing && (
                                        <div className="absolute inset-0 bg-white/50 flex items-center justify-center pointer-events-none">
                                            <span className="text-xs font-pixel bg-white border border-black px-2 shadow-out animate-pulse">WRITING...</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* System Console (Brain Log) */}
                            <div className={`bg-black border-2 shadow-in p-1 flex flex-col h-40 lg:h-48 font-pixel text-xs relative overflow-hidden transition-colors duration-200 ${analyzing ? 'border-gal-mint' : 'border-gray-500'}`}>
                                {/* Scanlines */}
                                <div className="absolute top-0 left-0 right-0 h-full bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] pointer-events-none opacity-20 z-10"></div>
                                
                                {/* Header / Status Line inside Terminal */}
                                <div className="flex justify-between items-center bg-gray-900 px-1 mb-1 text-[10px] text-gray-400 select-none z-20 shrink-0">
                                    <span>TERMINAL.EXE - PID:8080</span>
                                    <div className="flex items-center gap-1">
                                        <span>{analyzing ? "RX" : "IDLE"}</span>
                                        <div className={`w-2 h-2 rounded-full ${analyzing ? 'bg-gal-mint animate-pulse shadow-[0_0_5px_#98FF98]' : 'bg-red-900'}`}></div>
                                    </div>
                                </div>

                                <div className={`flex-1 overflow-y-auto scrollbar-none p-1 whitespace-pre-wrap font-mono z-0 transition-all duration-300 ${analyzing ? 'text-gal-mint drop-shadow-[0_0_2px_rgba(152,255,152,0.8)]' : 'text-green-600'}`} ref={logContainerRef}>
                                    <span className="text-gray-500">Microsoft(R) Windows 98</span>
                                    <br/>
                                    <span className="text-gray-500">(C) Copyright Microsoft Corp 1981-1999.</span>
                                    <br/><br/>
                                    {isLogActive ? (
                                        <>
                                            <span className="text-gal-pink">C:\GEMINI\BRAIN_LOG{'>'}</span> run analysis.exe --stream
                                            <br/>
                                            {logContent}
                                            {analyzing && (
                                                <span className="inline-block w-2 h-4 align-middle bg-gal-mint ml-0.5 animate-blink shadow-[0_0_8px_#98FF98]"></span>
                                            )}
                                        </>
                                    ) : (
                                        <span className="text-gray-500">C:\>_ Waiting for input...</span>
                                    )}
                                </div>
                            </div>

                            <Y2KButton 
                                onClick={handleGenerate} 
                                disabled={!preview || loading || analyzing}
                                className="h-10 font-bold w-full"
                            >
                                <span className="text-shine">🚀 LAUNCH APP</span>
                            </Y2KButton>
                        </div>

                    </div>
                </div>
            </div>
        </div>
        
        {/* Footer Status */}
        <div className="bg-win-gray border-t border-win-light px-2 py-0.5 text-xs flex justify-between shadow-out shrink-0">
            <span>{Object.keys(MemeStyle).length} object(s)</span>
            <span>{(file?.size || 0) / 1024}KB</span>
            <span>My Computer</span>
        </div>
    </div>
  );
};
