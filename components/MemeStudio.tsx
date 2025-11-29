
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
      // User prompt or default fallback
      const userText = prompt.trim() || "Meow! 🐱";

      // Enhanced Prompt for Social Media Post Style with Bilingual Text
      const finalPrompt = `Create a viral 'Social Media Post' style image featuring an Anime Cat Girl.

      CORE INSTRUCTION: "MUST DISPLAY BOTH ENGLISH and JAPANESE BILINGUAL TEXT with #MEOWACC, transform this image into a anime cat girl meme, make the ui y2k, and super kawaii, provide a manga panel retain the social media ui".

      VISUAL REQUIREMENTS:
      1. COMPOSITION: The image MUST look like a screenshot of a viral social media post (resembling Twitter/X or Instagram interface).
      2. AESTHETIC: Y2K Kawaii, Pastel colors, Holographic UI, Sparkles.
      3. SUBJECT: Transform the photo's subject into a cute Anime Cat Girl (Nekomimi) within the 'post' image area.
      4. UI ELEMENTS: Draw stylized social media icons (Heart/Like, Retweet, Share, Comment) around the character. ADD HASHTAG #MEOWACC appended to the image

      Make the transformed image into a viral social media post that is very cute and very captivating.`;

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
      link.download = `meowacc-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleShare = async () => {
    playClick();
    if (generatedImage) {
      if (navigator.share) {
         try {
            const blob = await (await fetch(generatedImage)).blob();
            const file = new File([blob], "meowacc.png", { type: blob.type });
            await navigator.share({
                title: '#MEOWACC',
                text: 'Join the movement! #MEOWACC',
                files: [file],
            });
         } catch (e) {
            console.error("Share failed", e);
         }
      } else {
         // Fallback
         alert("Image generated! Save it and tag #MEOWACC");
      }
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
        <div className="h-full flex flex-col font-pixel relative bg-[#f0f0f0] overflow-hidden">
            {/* Background Textures */}
            <div className="absolute inset-0 bg-glitter opacity-40 pointer-events-none z-0"></div>
            <div className="absolute inset-0 bg-pattern-grid bg-grid-sm opacity-10 pointer-events-none z-0"></div>

            {/* Main Content Area */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden flex flex-col items-center p-4 z-10">
                
                {generatedImage ? (
                    <div className="flex flex-col items-center gap-6 max-w-2xl w-full animate-float my-auto">
                        
                        {/* Title / Movement Header */}
                        <div className="text-center">
                            <h2 className="font-gal font-black text-3xl md:text-5xl text-shine drop-shadow-md tracking-tighter mb-1">#MEOWACC</h2>
                            <p className="font-pixel text-gray-500 text-xs md:text-sm tracking-widest uppercase bg-white/50 px-2 rounded-full inline-block">The Movement Is Now</p>
                        </div>

                        {/* Image Frame - Simple Gallery Style */}
                        <div className="bg-white p-3 md:p-4 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.3)] rotate-1 hover:rotate-0 transition-transform duration-300 w-full flex justify-center border border-gray-200">
                             <img 
                                src={generatedImage} 
                                alt="Generated Meme" 
                                className="max-w-full max-h-[50vh] object-contain block"
                             />
                        </div>

                        {/* Action Control Panel (Replaces old grid) */}
                        <div className="w-full mt-4 bg-win-gray shadow-out p-1 animate-float" style={{ animationDelay: '0.5s' }}>
                            {/* Toolbar Header */}
                            <div className="bg-gradient-to-r from-gal-pink to-gal-purple text-black font-bold font-pixel px-2 py-0.5 text-xs mb-1 flex justify-between items-center shadow-flat border border-b-black border-r-black border-t-pink-200 border-l-pink-200">
                                <span>EXPORT_WIZARD</span>
                                <span className="text-[10px] opacity-70">v2.0</span>
                            </div>
                            
                            {/* Button Group */}
                            <div className="flex flex-col sm:flex-row gap-2 p-1">
                                <Y2KButton onClick={handleDownload} className="flex-1 h-14 bg-white shadow-in hover:bg-blue-50 group relative overflow-hidden">
                                     <div className="absolute inset-0 bg-stripes opacity-10 pointer-events-none"></div>
                                     <div className="relative z-10 flex items-center justify-center gap-3">
                                        <div className="text-2xl group-hover:scale-110 transition-transform">💾</div>
                                        <div className="flex flex-col items-start text-left">
                                            <span className="font-bold text-sm group-hover:text-blue-600 font-pixel tracking-wide">SAVE FILE</span>
                                            <span className="text-[9px] text-gray-400">.PNG format</span>
                                        </div>
                                     </div>
                                </Y2KButton>
                                
                                <Y2KButton onClick={handleShare} className="flex-1 h-14 bg-white shadow-in hover:bg-pink-50 group relative overflow-hidden">
                                     <div className="absolute inset-0 bg-stripes opacity-10 pointer-events-none"></div>
                                     <div className="relative z-10 flex items-center justify-center gap-3">
                                        <div className="text-2xl group-hover:rotate-12 transition-transform">✨</div>
                                        <div className="flex flex-col items-start text-left">
                                            <span className="font-bold text-sm group-hover:text-pink-500 font-pixel tracking-wide">SHARE</span>
                                            <span className="text-[9px] text-gray-400">Spread #MEOWACC</span>
                                        </div>
                                     </div>
                                </Y2KButton>
                            </div>

                            {/* Secondary Action */}
                            <div className="px-1 pb-1">
                                <Y2KButton onClick={handleStartOver} className="w-full h-8 text-xs bg-transparent shadow-none hover:bg-gray-200 text-gray-600 hover:text-black border border-transparent hover:border-gray-400">
                                    ← Start New Project
                                </Y2KButton>
                            </div>
                        </div>
                        
                        <div className="text-center text-[10px] text-gray-400 font-pixel mt-2">
                           *Share your creation to support the #MEOWACC initiative.
                        </div>

                    </div>
                ) : (
                    // Loading State
                    <div className="flex flex-col items-center justify-center h-full w-full pointer-events-none">
                         <div className="bg-win-gray shadow-out p-1 w-full max-w-xs relative overflow-hidden group pointer-events-auto">
                            {/* Header */}
                            <div className="bg-[#000080] text-white px-2 py-0.5 font-bold font-pixel text-xs mb-4 flex justify-between items-center shadow-flat">
                                <span className="animate-pulse">PROCESSING_REQUEST...</span>
                                <button className="text-xs hover:text-red-300">X</button>
                            </div>
                            
                            <div className="p-8 flex flex-col gap-6 items-center text-center relative z-10">
                                {/* Pixel Cat SVG Animation */}
                                <div className="relative">
                                     <div className="absolute inset-0 bg-gal-pink blur-xl opacity-40 animate-pulse"></div>
                                     <svg width="80" height="80" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="animate-bounce drop-shadow-md">
                                        <rect x="2" y="5" width="5" height="4" fill="black"/>
                                        <rect x="17" y="5" width="5" height="4" fill="black"/>
                                        <rect x="3" y="6" width="3" height="2" fill="#FFB6C1"/>
                                        <rect x="18" y="6" width="3" height="2" fill="#FFB6C1"/>
                                        
                                        <rect x="2" y="9" width="20" height="11" fill="black"/>
                                        <rect x="3" y="10" width="18" height="9" fill="#FFB6C1"/>
                                        
                                        {/* Eyes */}
                                        <rect x="6" y="13" width="3" height="3" fill="black"/>
                                        <rect x="15" y="13" width="3" height="3" fill="black"/>
                                        <rect x="7" y="14" width="1" height="1" fill="white"/>
                                        <rect x="16" y="14" width="1" height="1" fill="white"/>
                                        
                                        {/* Mouth */}
                                        <rect x="11" y="16" width="2" height="1" fill="#FF69B4"/>
                                     </svg>
                                </div>

                                {/* Loading Text */}
                                <div className="w-full">
                                    <div className="font-pixel text-xl tracking-[0.2em] mb-2 text-black flex justify-center gap-1">
                                        <span className="animate-[bounce_1s_infinite]">L</span>
                                        <span className="animate-[bounce_1.1s_infinite]">O</span>
                                        <span className="animate-[bounce_1.2s_infinite]">A</span>
                                        <span className="animate-[bounce_1.3s_infinite]">D</span>
                                        <span className="animate-[bounce_1.4s_infinite]">I</span>
                                        <span className="animate-[bounce_1.5s_infinite]">N</span>
                                        <span className="animate-[bounce_1.6s_infinite]">G</span>
                                    </div>
                                    <div className="h-1 w-full bg-gray-300 shadow-in relative overflow-hidden">
                                        <div className="absolute inset-y-0 left-0 bg-gal-pink w-1/3 animate-progress"></div>
                                    </div>
                                </div>
                                
                                <div className="font-pixel text-[10px] text-gray-400">
                                    Meow-ifying pixels...
                                </div>
                            </div>
                         </div>
                    </div>
                )}
                
                {error && !loading && (
                     <div className="bg-win-gray shadow-out p-1 max-w-sm mx-auto mt-auto mb-auto animate-float">
                        <div className="bg-red-700 text-white px-2 py-1 font-bold text-sm mb-2 shadow-flat">System Error</div>
                        <div className="p-4 flex flex-col gap-3 items-center text-center">
                            <div className="text-3xl">⚠️</div>
                            <p className="font-bold">Transformation Failed</p>
                            <p className="text-xs bg-white border p-2 font-mono shadow-in text-left w-full max-h-32 overflow-auto">{error}</p>
                            <Y2KButton onClick={() => setView('studio')} className="w-full">Return to Studio</Y2KButton>
                        </div>
                    </div>
                )}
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
                                {/* Manual entry textarea removed as per request */}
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
