
import React, { useState, useRef, useEffect } from 'react';
import { Y2KButton } from './Y2KButton';
import { transformImage, analyzeImageStream } from '../services/gemini';
import { MemeStyle } from '../types';
import { playUpload, playMagic, playProcess, playSuccess, playError, playClick, playHover } from '../services/audio';
import { RetroLoader } from './RetroLoader';
import { Language, translations } from '../utils/translations';

export const MemeStudio: React.FC = () => {
  const [language, setLanguage] = useState<Language>('en');
  const t = translations[language]; // Current translation dictionary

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

  const toggleLanguage = () => {
      playClick();
      setLanguage(prev => prev === 'en' ? 'jp' : 'en');
  };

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
      setError(t.systemError);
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
      setError(err.message || t.unknownError);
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

  const handleTwitterShare = () => {
    playClick();
    // Twitter Intent
    const text = encodeURIComponent(t.shareMessage + t.twitterAttach);
    window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank');
  };

  // Helper for generating share data
  const getShareData = () => {
    if (!generatedImage) return null;
    
    const dataUrlToFile = (dataUrl: string, filename: string): File => {
        const arr = dataUrl.split(',');
        const mime = arr[0].match(/:(.*?);/)?.[1] || 'image/png';
        const bstr = atob(arr[1]);
        let n = bstr.length;
        const u8arr = new Uint8Array(n);
        while(n--){
            u8arr[n] = bstr.charCodeAt(n);
        }
        return new File([u8arr], filename, {type:mime});
    };

    const file = dataUrlToFile(generatedImage, "meowacc.png");
    return {
        title: '#MEOWACC',
        text: t.shareMessage,
        files: [file],
    };
  };

  const handleShare = async () => {
    playClick();
    if (generatedImage) {
         try {
            if (!navigator.share) {
                alert(t.systemShareError);
                return;
            }

            const shareData = getShareData();
            if (!shareData) return;

            if (navigator.canShare && navigator.canShare(shareData)) {
                await navigator.share(shareData);
            } else {
                await navigator.share({
                    title: '#MEOWACC',
                    text: t.shareMessage,
                    url: window.location.href 
                });
            }
         } catch (e: any) {
            if (e.name === 'AbortError' || e.name === 'NotAllowedError') {
                return; 
            }
            console.error("Share failed", e);
            alert(t.shareFailError);
         }
    } else {
        alert(t.noImageError);
    }
  };

  const handleInstaShare = async () => {
      playClick();
      if (!generatedImage) {
          alert(t.noImageError);
          return;
      }

      // Check for share support first
      if (!navigator.share || !navigator.canShare) {
          alert(t.instaDesktopError);
          return;
      }

      try {
          const shareData = getShareData();
          if (shareData && navigator.canShare(shareData)) {
              // On Mobile, this opens the system sheet where they can select Instagram Stories/Feed
              await navigator.share(shareData);
          } else {
              alert(t.instaDesktopError);
          }
      } catch (e: any) {
          // If cancelled, do nothing
          if (e.name === 'AbortError') return;
          // Otherwise warn
          alert(t.instaDesktopError);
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
            <div className="flex-1 overflow-y-auto overflow-x-hidden flex flex-col items-center p-4 z-10 justify-center">
                
                {generatedImage ? (
                    <div className="flex flex-col items-center gap-6 max-w-2xl w-full animate-float my-auto">
                        
                        {/* Title / Movement Header */}
                        <div className="text-center">
                            <h2 className="font-gal font-black text-3xl md:text-5xl text-shine drop-shadow-md tracking-tighter mb-1">{t.movementTitle}</h2>
                            <p className="font-pixel text-gray-500 text-xs md:text-sm tracking-widest uppercase bg-white/50 px-2 rounded-full inline-block">{t.movementSubtitle}</p>
                        </div>

                        {/* Image Frame - Enhanced Y2K Window Style */}
                        <div className="relative group w-auto inline-block mx-auto">
                            {/* Decorative Glow */}
                            <div className="absolute -inset-1 bg-gradient-to-r from-gal-pink via-purple-400 to-gal-mint rounded-sm opacity-50 blur-sm group-hover:opacity-80 transition-opacity duration-700 animate-pulse"></div>
                            
                            {/* Structural Window Frame */}
                            <div className="relative bg-win-gray p-1 border-2 border-t-white border-l-white border-b-black border-r-black shadow-out">
                                 {/* Inner Inset Bevel */}
                                 <div className="border-2 border-t-black border-l-black border-b-white border-r-white p-[2px] bg-[#2a2a2a]">
                                     {/* Textured Background for transparency/fitting */}
                                     <div className="bg-pattern-grid bg-[length:8px_8px] flex items-center justify-center overflow-hidden">
                                        <img 
                                            src={generatedImage} 
                                            alt="Generated Meme" 
                                            // Constrained sizing for responsive inline fit
                                            className="max-h-[45vh] md:max-h-[55vh] w-auto max-w-full object-contain block shadow-[0_0_15px_rgba(0,0,0,0.5)]"
                                        />
                                     </div>
                                 </div>
                            </div>
                        </div>

                        {/* Export Wizard Toolbar */}
                        <div className="bg-win-gray shadow-out p-1 w-full max-w-lg animate-float" style={{ animationDelay: '0.5s' }}>
                            <div className="bg-gradient-to-r from-gal-pink to-gal-purple px-2 py-1 flex items-center gap-2 mb-1">
                                <span className="font-gal font-bold text-white text-sm">{t.exportWizard}</span>
                            </div>
                            <div className="bg-white border-2 border-inset border-gray-400 p-4 flex flex-col gap-4">
                                
                                <div className="grid grid-cols-2 gap-3">
                                    {/* Primary Action: Save */}
                                    <button 
                                        onClick={handleDownload}
                                        className="col-span-2 flex items-center justify-center gap-2 bg-win-gray border-2 border-t-white border-l-white border-b-black border-r-black active:border-t-black active:border-l-black active:border-b-white active:border-r-white p-3 hover:bg-gray-100 transition-colors group"
                                    >
                                        <span className="text-2xl group-active:scale-95 transition-transform">💾</span>
                                        <div className="text-left leading-tight">
                                            <div className="font-bold font-pixel text-lg">{t.saveImage}</div>
                                            <div className="text-xs text-gray-500 font-pixel">{t.saveLocal}</div>
                                        </div>
                                    </button>

                                    {/* Social: Twitter */}
                                    <button 
                                        onClick={handleTwitterShare}
                                        className="flex items-center justify-center gap-2 bg-[#1DA1F2] text-white border-2 border-t-white border-l-white border-b-black border-r-black active:border-t-black active:border-l-black active:border-b-white active:border-r-white p-2 hover:brightness-110 active:translate-y-px"
                                    >
                                        <span className="text-xl">🐦</span>
                                        <div className="text-left leading-tight">
                                            <div className="font-bold font-pixel">{t.postToX}</div>
                                            <div className="text-[10px] opacity-90 font-pixel">{t.attachManually}</div>
                                        </div>
                                    </button>

                                    {/* Social: Instagram */}
                                    <button 
                                        onClick={handleInstaShare}
                                        className="flex items-center justify-center gap-2 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 text-white border-2 border-t-white border-l-white border-b-black border-r-black active:border-t-black active:border-l-black active:border-b-white active:border-r-white p-2 hover:brightness-110 active:translate-y-px"
                                    >
                                        <span className="text-xl">📸</span>
                                        <div className="text-left leading-tight">
                                            <div className="font-bold font-pixel">{t.postToInsta}</div>
                                            <div className="text-[10px] opacity-90 font-pixel">{t.mobileOnly}</div>
                                        </div>
                                    </button>

                                    {/* System Share (Full Width on mobile if needed, but keeping grid uniform) */}
                                    <button 
                                        onClick={handleShare}
                                        className="col-span-2 md:col-span-2 flex items-center justify-center gap-2 bg-gal-mint text-black border-2 border-t-white border-l-white border-b-black border-r-black active:border-t-black active:border-l-black active:border-b-white active:border-r-white p-2 hover:brightness-110 active:translate-y-px"
                                    >
                                        <span className="text-xl">📱</span>
                                        <div className="text-left leading-tight">
                                            <div className="font-bold font-pixel">{t.shareSystem}</div>
                                            <div className="text-[10px] opacity-75 font-pixel">{t.nativeMenu}</div>
                                        </div>
                                    </button>
                                </div>

                                <div className="bg-[#ffebf5] border border-gal-pink p-2 text-center">
                                    <p className="font-gal text-xs text-gal-pink font-bold">
                                        {t.shareTip}
                                    </p>
                                </div>

                                <button 
                                    onClick={handleStartOver}
                                    className="text-xs text-gray-500 underline hover:text-gal-pink font-pixel mt-1"
                                >
                                    {t.startNew}
                                </button>
                            </div>
                        </div>

                    </div>
                ) : (
                    /* Loading or Error State */
                    <div className="w-full flex flex-col items-center justify-center gap-4">
                        {loading && <RetroLoader language={language} />}
                        
                        {/* Error Message */}
                        {error && !loading && (
                            <div className="bg-red-100 border-2 border-red-500 p-4 max-w-sm text-center shadow-out">
                                <div className="font-bold text-red-600 mb-1">{t.errorTitle}</div>
                                <div className="text-xs text-red-800">{error}</div>
                                <Y2KButton onClick={() => setView('studio')} className="mt-2 w-full justify-center">
                                    {t.tryAgain}
                                </Y2KButton>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
      );
  }

  // --- STUDIO VIEW (Main Interface) ---
  return (
    <div className="flex flex-col h-full bg-[#f0f0f0] overflow-hidden">
        {/* Menu Bar (Fake) */}
        <div className="flex bg-win-gray border-b border-white shadow-sm px-1 py-0.5 gap-2 text-sm font-pixel select-none shrink-0 items-center justify-between">
            <div className="flex gap-2">
                <span className="underline cursor-pointer hover:bg-blue-800 hover:text-white px-1">{t.file}</span>
                <span className="underline cursor-pointer hover:bg-blue-800 hover:text-white px-1">{t.edit}</span>
                <span className="underline cursor-pointer hover:bg-blue-800 hover:text-white px-1">{t.view}</span>
                <span className="underline cursor-pointer hover:bg-blue-800 hover:text-white px-1">{t.help}</span>
            </div>
            {/* Language Toggle */}
            <div 
                onClick={toggleLanguage}
                className="cursor-pointer bg-blue-100 hover:bg-blue-200 border border-blue-400 px-2 rounded-sm text-xs text-blue-900 font-bold active:bg-blue-300 select-none"
            >
                {t.language}
            </div>
        </div>

        {/* Toolbar (Fake) */}
        <div className="bg-win-gray p-1 border-b border-gray-400 flex gap-2 shrink-0 overflow-x-auto">
             <button className="w-8 h-8 border border-gray-400 bg-win-light flex items-center justify-center active:border-black active:bg-gray-200">💾</button>
             <button className="w-8 h-8 border border-gray-400 bg-win-light flex items-center justify-center active:border-black active:bg-gray-200">🖨️</button>
             <div className="w-[1px] bg-gray-400 h-full mx-1"></div>
             <button className="w-8 h-8 border border-gray-400 bg-win-light flex items-center justify-center active:border-black active:bg-gray-200">✨</button>
        </div>

        {/* Address Bar */}
        <div className="bg-win-gray px-2 py-1 flex items-center gap-2 font-pixel shrink-0 text-sm md:text-base border-b border-gray-400">
            <span>{t.addressLabel}</span>
            <div className="flex-1 bg-white border border-gray-500 inset-shadow px-1 h-6 flex items-center overflow-hidden whitespace-nowrap">
                {t.addressPath}
            </div>
            <span className="text-green-600 cursor-pointer">{t.go}</span>
        </div>

        {/* Main Split View */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            
            {/* Left Sidebar / Folders */}
            <div className="md:w-48 bg-white border-r border-gray-400 flex md:flex-col overflow-x-auto md:overflow-y-auto shrink-0 p-1 md:p-2 gap-1 md:gap-2">
                <div className="flex items-center gap-2 p-1 hover:bg-blue-600 hover:text-white cursor-pointer group rounded-sm min-w-[100px] md:min-w-0">
                    <span className="text-xl">📂</span>
                    <span className="font-pixel text-sm truncate">{t.myPictures}</span>
                </div>
                 <div className="flex items-center gap-2 p-1 hover:bg-blue-600 hover:text-white cursor-pointer group rounded-sm min-w-[100px] md:min-w-0">
                    <span className="text-xl">✨</span>
                    <span className="font-pixel text-sm truncate">{t.memeTemplates}</span>
                </div>
                 <div className="flex items-center gap-2 p-1 bg-blue-600 text-white cursor-pointer group rounded-sm min-w-[100px] md:min-w-0">
                    <span className="text-xl">🐈</span>
                    <span className="font-pixel text-sm truncate">{t.nekomimiGen}</span>
                </div>
            </div>

            {/* Right Content Area */}
            <div className="flex-1 bg-white p-2 md:p-4 overflow-y-auto flex flex-col gap-4 relative">
                 {/* Animated BG for Content */}
                 <div className="absolute inset-0 bg-glitter opacity-30 pointer-events-none"></div>

                 <div className="z-10 flex flex-col lg:flex-row gap-4 h-full">
                     
                     {/* Image Viewer Pane */}
                     <div className="flex-1 flex flex-col gap-2 min-h-[300px]">
                        <div className="font-gal font-bold text-gal-pink flex items-center gap-2">
                            <span className="text-xl">📸</span> 
                            <span>{t.step1Title}</span>
                        </div>
                        
                        {/* Wrapper for Sparkling Border Effect */}
                        <div className="flex-1 relative p-[4px] bg-gradient-to-r from-gal-pink via-purple-300 to-gal-mint shadow-in rounded-sm">
                            {/* Animated Glitter Overlay on the border */}
                            <div className="absolute inset-0 bg-glitter opacity-50 pointer-events-none"></div>

                            {/* Actual Preview Container */}
                            <div 
                                className="w-full h-full bg-gray-800 border-2 border-gray-600 shadow-inner relative group cursor-pointer overflow-hidden flex items-center justify-center bg-stripes bg-[length:20px_20px]"
                                onClick={() => fileInputRef.current?.click()}
                                onMouseEnter={playHover}
                            >
                                <input 
                                    type="file" 
                                    ref={fileInputRef}
                                    className="hidden" 
                                    accept="image/*"
                                    onChange={handleFileChange}
                                />
                                
                                {preview ? (
                                    <img 
                                        src={preview} 
                                        alt="Preview" 
                                        className="max-w-full max-h-[40vh] md:max-h-full object-contain pointer-events-none"
                                    />
                                ) : (
                                    <div className="text-center p-6 bg-win-gray border-2 border-t-white border-l-white border-b-black border-r-black shadow-out relative z-10">
                                        <div className="text-4xl mb-2 animate-bounce">🖼️</div>
                                        <p className="font-pixel mb-2">{t.doubleClickUpload}</p>
                                        <Y2KButton variant="secondary" className="mx-auto">{t.browse}</Y2KButton>
                                    </div>
                                )}

                                {/* Hover Overlay */}
                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-center justify-center z-20">
                                    <span className="text-white font-pixel text-lg drop-shadow-md">{t.clickToChange}</span>
                                </div>
                            </div>
                        </div>
                     </div>

                     {/* Controls Pane */}
                     <div className="lg:w-80 flex flex-col gap-4 bg-win-gray border-2 border-t-white border-l-white border-b-black border-r-black p-2 shadow-out h-fit">
                         
                         {/* Title Bar for Controls */}
                         <div className="bg-gradient-to-r from-purple-700 to-pink-600 px-2 py-1 text-white font-gal font-bold text-sm shadow-sm">
                             {t.systemProperties}
                         </div>

                         {/* Prompt Logic */}
                         <div className="flex flex-col gap-2 p-2 border-2 border-inset border-gray-400 bg-[#fbfbfb]">
                             <label className="font-pixel font-bold">{t.step2Title}</label>
                             
                             <button
                                disabled={!preview || analyzing}
                                onClick={handleAnalyze}
                                className={`
                                    w-full py-3 px-2 border-2 font-gal font-bold text-sm flex items-center justify-center gap-2 transition-all
                                    ${!preview 
                                        ? 'bg-gray-200 border-gray-400 text-gray-400 cursor-not-allowed' 
                                        : 'bg-gradient-to-r from-gal-pink to-gal-light border-t-white border-l-white border-b-gray-600 border-r-gray-600 shadow-out hover:brightness-110 active:shadow-in active:translate-y-[1px] text-black'}
                                `}
                             >
                                 {analyzing ? (
                                     <>
                                        <span className="animate-spin">⚙️</span> 
                                        <span>{t.reading}</span>
                                     </>
                                 ) : !preview ? (
                                     <span>{t.uploadFirst}</span>
                                 ) : (
                                     <>
                                        <span>{t.autoWritePrompt}</span>
                                     </>
                                 )}
                             </button>
                             <p className="text-[10px] text-gray-500 font-pixel text-center">
                                 {t.thinkingDesc}
                             </p>
                         </div>

                          {/* Brain Log Console */}
                          <div className={`
                             flex flex-col border-2 border-inset border-gray-600 bg-black p-1 h-32 relative group overflow-hidden
                             ${isLogActive ? 'opacity-100' : 'opacity-70 grayscale'}
                         `}>
                             {/* Terminal Header */}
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

                         {/* Action Buttons */}
                         <div className="mt-auto pt-2 border-t border-gray-300">
                            <button
                                onClick={handleGenerate}
                                disabled={!preview || loading || analyzing}
                                className={`
                                    w-full py-2 border-2 font-pixel text-lg font-bold shadow-out active:shadow-in active:translate-y-[1px]
                                    ${!preview || loading || analyzing
                                        ? 'bg-gray-300 text-gray-500 border-gray-400'
                                        : 'bg-win-blue text-white border-t-blue-400 border-l-blue-400 border-b-black border-r-black hover:bg-blue-800'}
                                `}
                            >
                                {loading ? t.processing : t.launch}
                            </button>
                         </div>
                     </div>
                 </div>
            </div>
        </div>

        {/* Status Bar */}
        <div className="bg-win-gray border-t border-white shadow-out px-2 py-0.5 text-xs font-pixel flex gap-4 shrink-0">
            <span className="flex-1">{t.ready}</span>
            <div className="border border-gray-400 shadow-in px-2 w-24 bg-white hidden sm:block">{t.mem}</div>
            <div className="border border-gray-400 shadow-in px-2 w-16 bg-white hidden sm:block">{t.caps}</div>
        </div>
    </div>
  );
};