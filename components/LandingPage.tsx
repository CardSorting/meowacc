import React, { useState, useEffect } from 'react';
import { Window } from './Window';
import { Y2KButton } from './Y2KButton';
import { AuthModal } from './auth/AuthModal';
import { useLanguage } from '../contexts/LanguageContext';
import { playClick } from '../services/audio';
import { 
  Sparkle, 
  KawaiiStar, 
  KawaiiHeart, 
  CornerBrackets, 
  KawaiiCat, 
  KawaiiRainbow,
  Win95Divider,
  KawaiiCloud,
  KawaiiSun,
  KawaiiMoon,
  DecorativeBorder
} from './SVGGraphics';

interface LandingPageProps {
  onGetStarted: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  const { language, toggleLanguage, t } = useLanguage();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('signup');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Track mouse for parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {/* Enhanced Glitter Background Effect */}
      <div className="fixed inset-0 bg-glitter opacity-40 pointer-events-none z-0"></div>
      
      {/* Animated Gradient Background */}
      <div 
        className="fixed inset-0 bg-gradient-to-br from-[#008080] via-[#0080FF] to-[#8000FF] pointer-events-none z-0"
        style={{
          backgroundPosition: `${mousePosition.x}% ${mousePosition.y}%`,
          transition: 'background-position 0.3s ease-out',
        }}
      ></div>
      
      <div className="min-h-screen p-2 md:p-6 flex items-center justify-center relative overflow-hidden font-pixel">
        {/* Enhanced Animated Sparkles with more variety */}
        <div className="fixed inset-0 pointer-events-none z-0">
          {[...Array(15)].map((_, i) => {
            const emojis = ['✨', '⭐', '💫', '🌟', '💖'];
            const emoji = emojis[i % emojis.length];
            return (
              <div
                key={i}
                className="absolute text-xl md:text-2xl opacity-70 animate-float"
                style={{
                  left: `${(i * 7) % 100}%`,
                  top: `${(i * 11) % 100}%`,
                  animationDelay: `${(i * 0.3) % 3}s`,
                  animationDuration: `${3 + (i % 3)}s`,
                  transform: `scale(${0.8 + (i % 3) * 0.2})`,
                }}
              >
                {emoji}
              </div>
            );
          })}
        </div>


        {/* Desktop Icons - Hidden on mobile */}
        <div className="fixed top-6 left-6 flex flex-col gap-8 z-0 pointer-events-none hidden md:flex">
          <div className="flex flex-col items-center gap-1 w-20 group pointer-events-auto cursor-pointer">
            <div className="text-4xl filter drop-shadow-md mb-1 transition-transform group-active:translate-y-1 group-hover:scale-110">💻</div>
            <span className="text-white bg-[#008080] text-xs px-1 dotted-border shadow-sm font-pixel">My Computer</span>
          </div>
          <div className="flex flex-col items-center gap-1 w-20 group pointer-events-auto cursor-pointer">
            <div className="text-4xl filter drop-shadow-md mb-1 transition-transform group-active:translate-y-1 group-hover:scale-110">🗑️</div>
            <span className="text-white bg-[#008080] text-xs px-1 dotted-border shadow-sm font-pixel">Recycle Bin</span>
          </div>
          <div className="flex flex-col items-center gap-1 w-20 group pointer-events-auto cursor-pointer">
            <div className="text-4xl filter drop-shadow-md mb-1 transition-transform group-active:translate-y-1 group-hover:scale-110">🌐</div>
            <span className="text-white bg-[#008080] text-xs px-1 dotted-border shadow-sm font-pixel">Internet</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl w-full z-10 animate-fade-in">
          <Window title={t.landingWelcome} icon="🎨" className="shadow-2xl relative">
            {/* Enhanced Holographic Sheen Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/15 to-transparent opacity-50 pointer-events-none animate-shine" style={{ backgroundSize: '200% 200%' }}></div>
            
            {/* Subtle glow border effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-gal-pink/30 via-purple-500/30 to-blue-400/30 rounded-sm blur-md opacity-60"></div>
            
            <div className="p-6 md:p-12 bg-win-gray relative z-10 overflow-hidden">
              {/* Language Switcher - Enhanced top right with SVG decorations */}
              <div className="absolute top-4 right-4 z-20">
                <div className="relative group">
                  {/* Decorative SVG sparkles */}
                  <div className="absolute -top-1 -right-1 opacity-60 group-hover:opacity-100 transition-opacity">
                    <Sparkle size={16} color="#FF69B4" className="svg-glow" />
                  </div>
                  <div className="absolute -bottom-1 -left-1 opacity-60 group-hover:opacity-100 transition-opacity">
                    <KawaiiStar size={14} color="#FFD700" className="svg-glow" />
                  </div>
                  
                  <button
                    onClick={() => {
                      playClick();
                      toggleLanguage();
                    }}
                    className="bg-win-gray shadow-out px-5 py-2.5 font-pixel text-sm text-black hover:brightness-110 active:shadow-in active:translate-y-[1px] transition-all flex items-center gap-2.5 group relative overflow-hidden border-2 border-win-shadow"
                    title={language === 'en' ? '日本語に切り替え' : 'Switch to English'}
                  >
                    {/* Hover glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    <span className="relative z-10 flex items-center gap-2.5">
                      <span className="text-xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">
                        {language === 'en' ? '🇯🇵' : '🇺🇸'}
                      </span>
                      <span className="font-bold text-base">{language === 'en' ? '日本語' : 'English'}</span>
                      <span className="text-sm opacity-70 group-hover:opacity-100 transition-opacity">🌐</span>
                    </span>
                  </button>
                </div>
              </div>
              
              {/* Decorative Top Border */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gal-pink to-transparent opacity-50"></div>
              
              {/* Hero Section - Enhanced with Custom SVGs */}
              <div className="text-center mb-12 relative">
                {/* Corner decorations */}
                <div className="absolute -top-4 -left-4 opacity-40 animate-pulse hidden md:block">
                  <CornerBrackets size={50} color="#FF69B4" />
                </div>
                <div className="absolute -top-4 -right-4 opacity-40 animate-pulse hidden md:block" style={{ transform: 'scaleX(-1)' }}>
                  <CornerBrackets size={50} color="#FF69B4" />
                </div>
                
                <div className="relative inline-block mb-8">
                  {/* Main emoji with multiple glow layers */}
                  <div className="relative">
                    <div className="text-8xl md:text-[10rem] mb-4 animate-bounce relative z-20 drop-shadow-2xl">🎨</div>
                    {/* Multiple glow layers for depth */}
                    <div className="absolute inset-0 text-8xl md:text-[10rem] blur-2xl opacity-40 animate-pulse z-10" style={{ filter: 'blur(30px)' }}>🎨</div>
                    <div className="absolute inset-0 text-8xl md:text-[10rem] blur-xl opacity-30 animate-pulse z-0" style={{ filter: 'blur(20px)', animationDelay: '0.5s' }}>🎨</div>
                    {/* Orbiting SVG sparkles */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-spin-slow" style={{ animationDuration: '8s' }}>
                      <Sparkle size={32} color="#FF69B4" className="svg-glow" />
                    </div>
                    <div className="absolute bottom-0 right-0 animate-spin-slow" style={{ animationDuration: '6s', animationDirection: 'reverse' }}>
                      <KawaiiStar size={28} color="#FFD700" className="svg-glow" />
                    </div>
                    <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 animate-spin-slow" style={{ animationDuration: '10s' }}>
                      <KawaiiHeart size={24} color="#FF69B4" className="svg-glow" />
                    </div>
                    <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 animate-spin-slow" style={{ animationDuration: '7s', animationDirection: 'reverse' }}>
                      <Sparkle size={26} color="#98FF98" className="svg-glow" />
                    </div>
                  </div>
                </div>
                
                {/* Decorative divider with SVGs */}
                <div className="flex items-center justify-center gap-4 mb-6">
                  <KawaiiSun size={32} className="animate-pulse" />
                  <Win95Divider size={200} className="hidden md:block" />
                  <KawaiiMoon size={32} className="animate-pulse" style={{ animationDelay: '0.5s' }} />
                </div>
                
                <h1 className="text-5xl md:text-7xl font-gal font-black mb-6 text-black leading-tight drop-shadow-md">
                  {t.landingTitle}
                  <br />
                  <span className="text-shine inline-block relative">
                    {t.landingTitleHighlight}
                    <span className="absolute -top-2 -right-2 animate-bounce">
                      <Sparkle size={24} color="#FF69B4" className="svg-glow" />
                    </span>
                  </span>
                </h1>
                <p className="text-xl md:text-2xl font-gal text-gray-700 mb-10 max-w-3xl mx-auto leading-relaxed">
                  {t.landingSubtitle}
                </p>
                
                {/* Decorative bottom elements */}
                <div className="flex items-center justify-center gap-6 mt-8">
                  <KawaiiCloud size={40} className="animate-float" />
                  <KawaiiRainbow size={120} className="hidden md:block animate-float" style={{ animationDelay: '0.3s' }} />
                  <KawaiiCloud size={40} className="animate-float" style={{ animationDelay: '0.6s' }} />
                </div>
              </div>

              {/* Enhanced Features Grid with Custom SVGs */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div className="bg-win-light shadow-out p-8 hover:shadow-[0_0_20px_rgba(255,105,180,0.4)] transition-all duration-300 group relative overflow-hidden">
                  {/* SVG decorative elements */}
                  <div className="absolute top-2 right-2 opacity-20 group-hover:opacity-40 transition-opacity">
                    <KawaiiStar size={32} color="#FFD700" />
                  </div>
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-gal-pink/0 via-gal-pink/0 to-gal-pink/0 group-hover:from-gal-pink/10 group-hover:via-gal-pink/5 group-hover:to-gal-pink/10 transition-all duration-300"></div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="text-5xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">📊</div>
                      <Sparkle className="opacity-60 group-hover:opacity-100 transition-opacity svg-glow" size={20} color="#FF69B4" />
                    </div>
                    <h3 className="font-gal font-black text-black mb-3 text-xl">{t.featureDataAnalysis}</h3>
                    <p className="text-sm font-gal text-gray-700 leading-relaxed">
                      {t.featureDataAnalysisDesc}
                    </p>
                  </div>
                </div>
                <div className="bg-win-light shadow-out p-8 hover:shadow-[0_0_20px_rgba(255,105,180,0.4)] transition-all duration-300 group relative overflow-hidden">
                  <div className="absolute top-2 right-2 opacity-20 group-hover:opacity-40 transition-opacity">
                    <KawaiiHeart size={32} color="#FF69B4" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-gal-pink/0 via-gal-pink/0 to-gal-pink/0 group-hover:from-gal-pink/10 group-hover:via-gal-pink/5 group-hover:to-gal-pink/10 transition-all duration-300"></div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="text-5xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">✨</div>
                      <KawaiiStar className="opacity-60 group-hover:opacity-100 transition-opacity svg-glow" size={20} color="#FFD700" />
                    </div>
                    <h3 className="font-gal font-black text-black mb-3 text-xl">{t.featureKawaiiMagic}</h3>
                    <p className="text-sm font-gal text-gray-700 leading-relaxed">
                      {t.featureKawaiiMagicDesc}
                    </p>
                  </div>
                </div>
                <div className="bg-win-light shadow-out p-8 hover:shadow-[0_0_20px_rgba(255,105,180,0.4)] transition-all duration-300 group relative overflow-hidden">
                  <div className="absolute top-2 right-2 opacity-20 group-hover:opacity-40 transition-opacity">
                    <Sparkle size={32} color="#98FF98" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-gal-pink/0 via-gal-pink/0 to-gal-pink/0 group-hover:from-gal-pink/10 group-hover:via-gal-pink/5 group-hover:to-gal-pink/10 transition-all duration-300"></div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="text-5xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">🎯</div>
                      <KawaiiHeart className="opacity-60 group-hover:opacity-100 transition-opacity svg-glow" size={20} color="#FF69B4" />
                    </div>
                    <h3 className="font-gal font-black text-black mb-3 text-xl">{t.featureEasyExport}</h3>
                    <p className="text-sm font-gal text-gray-700 leading-relaxed">
                      {t.featureEasyExportDesc}
                    </p>
                  </div>
                </div>
              </div>

              {/* How It Works Section with Custom SVGs */}
              <div className="mb-12">
                <div className="text-center mb-6">
                  <h2 className="text-3xl md:text-4xl font-gal font-black mb-4 text-black">
                    <span className="text-shine">{t.howItWorks}</span>
                  </h2>
                  {/* SVG divider */}
                  <div className="flex items-center justify-center gap-2 my-4">
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-400 to-gray-400"></div>
                    <KawaiiStar size={24} color="#FF69B4" className="svg-glow" />
                    <div className="flex-1 h-px bg-gradient-to-l from-transparent via-gray-400 to-gray-400"></div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {[
                    { step: '1', icon: '📤', title: t.stepUpload, desc: t.stepUploadDesc, svg: <Sparkle size={16} color="#FF69B4" /> },
                    { step: '2', icon: '🔍', title: t.stepAnalyze, desc: t.stepAnalyzeDesc, svg: <KawaiiStar size={16} color="#FFD700" /> },
                    { step: '3', icon: '✨', title: t.stepTransform, desc: t.stepTransformDesc, svg: <KawaiiHeart size={16} color="#FF69B4" /> },
                    { step: '4', icon: '💾', title: t.stepExport, desc: t.stepExportDesc, svg: <Sparkle size={16} color="#98FF98" /> },
                  ].map((item, idx) => (
                    <div key={idx} className="bg-win-light shadow-out p-6 text-center group hover:shadow-[0_0_15px_rgba(255,105,180,0.3)] transition-all duration-300 relative">
                      {/* SVG corner decoration */}
                      <div className="absolute top-1 right-1 opacity-20 group-hover:opacity-40 transition-opacity">
                        {item.svg}
                      </div>
                      <div className="absolute -top-2 -left-2 w-8 h-8 bg-gal-pink rounded-full flex items-center justify-center text-white font-pixel font-bold text-sm shadow-out group-hover:scale-110 transition-transform">
                        {item.step}
                      </div>
                      <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                      <h4 className="font-gal font-black text-black mb-1">{item.title}</h4>
                      <p className="text-xs font-gal text-gray-600">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Enhanced CTA Section */}
              <div className="mb-10">
                <div className="bg-gradient-to-r from-gal-pink/20 via-purple-500/20 to-blue-400/20 border-2 border-gal-pink/30 shadow-out p-8 text-center relative overflow-hidden">
                  {/* Animated background pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-full h-full bg-glitter"></div>
                  </div>
                  
                  <div className="relative z-10">
                    <h3 className="text-2xl md:text-3xl font-gal font-black text-black mb-4">
                      {t.ctaTitle} <span className="text-shine">{t.ctaTitleHighlight}</span>? 🎨
                    </h3>
                    <p className="text-base font-gal text-gray-700 mb-6 max-w-2xl mx-auto">
                      {t.ctaSubtitle}
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                      <Y2KButton
                        variant="primary"
                        onClick={() => {
                          setAuthMode('signup');
                          setShowAuthModal(true);
                        }}
                        className="min-w-[240px] text-xl py-4 relative overflow-hidden group"
                      >
                        <span className="relative z-10 flex items-center justify-center gap-3">
                          <span className="group-hover:animate-spin-slow inline-block text-2xl">🚀</span>
                          <span className="font-bold">{t.getStarted}</span>
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-gal-pink/30 via-transparent to-gal-pink/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </Y2KButton>
                      <Y2KButton
                        variant="secondary"
                        onClick={() => {
                          setAuthMode('login');
                          setShowAuthModal(true);
                        }}
                        className="min-w-[240px] text-xl py-4 relative overflow-hidden group"
                      >
                        <span className="relative z-10 flex items-center justify-center gap-3">
                          <span className="group-hover:scale-110 transition-transform duration-300 inline-block text-2xl">🔑</span>
                          <span className="font-bold">{t.signIn}</span>
                        </span>
                      </Y2KButton>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enhanced Additional Info with Custom SVGs */}
              <div className="text-center">
                <div className="inline-flex flex-col items-center gap-4">
                  {/* Decorative border */}
                  <div className="opacity-60">
                    <DecorativeBorder size={300} className="hidden md:block" />
                  </div>
                  
                  <div className="inline-flex items-center gap-3 bg-win-light shadow-in px-6 py-3 rounded-sm border-2 border-win-shadow relative">
                    {/* SVG decorations */}
                    <div className="absolute -left-2 -top-2 animate-pulse">
                      <KawaiiStar size={20} color="#FFD700" className="svg-glow" />
                    </div>
                    <div className="absolute -right-2 -top-2 animate-pulse" style={{ animationDelay: '0.3s' }}>
                      <Sparkle size={20} color="#FF69B4" className="svg-glow" />
                    </div>
                    <div className="absolute -left-2 -bottom-2 animate-pulse" style={{ animationDelay: '0.6s' }}>
                      <KawaiiHeart size={20} color="#FF69B4" className="svg-glow" />
                    </div>
                    <div className="absolute -right-2 -bottom-2 animate-pulse" style={{ animationDelay: '0.9s' }}>
                      <KawaiiStar size={20} color="#98FF98" className="svg-glow" />
                    </div>
                    
                    <span className="text-lg animate-pulse">
                      <Sparkle size={20} color="#FF69B4" className="svg-glow" />
                    </span>
                    <p className="text-sm md:text-base font-gal text-gray-700 font-bold">
                      {t.freeToUse}
                    </p>
                    <span className="text-lg animate-pulse" style={{ animationDelay: '0.5s' }}>
                      <Sparkle size={20} color="#FF69B4" className="svg-glow" />
                    </span>
                  </div>
                  
                  <div className="opacity-60">
                    <DecorativeBorder size={300} className="hidden md:block" style={{ transform: 'scaleY(-1)' }} />
                  </div>
                </div>
              </div>
              
              {/* Language Switcher - Enhanced Integrated Section */}
              <div className="mt-10 flex justify-center">
                <div className="inline-flex items-center gap-4 bg-win-light shadow-out px-6 py-4 border-2 border-win-shadow relative group overflow-visible">
                  {/* Enhanced Decorative SVG elements */}
                  <div className="absolute -left-2 -top-2 opacity-70 group-hover:opacity-100 transition-opacity animate-pulse">
                    <KawaiiStar size={20} color="#FFD700" className="svg-glow" />
                  </div>
                  <div className="absolute -right-2 -top-2 opacity-70 group-hover:opacity-100 transition-opacity animate-pulse" style={{ animationDelay: '0.3s' }}>
                    <Sparkle size={20} color="#FF69B4" className="svg-glow" />
                  </div>
                  <div className="absolute -left-2 -bottom-2 opacity-70 group-hover:opacity-100 transition-opacity animate-pulse" style={{ animationDelay: '0.6s' }}>
                    <KawaiiHeart size={18} color="#FF69B4" className="svg-glow" />
                  </div>
                  <div className="absolute -right-2 -bottom-2 opacity-70 group-hover:opacity-100 transition-opacity animate-pulse" style={{ animationDelay: '0.9s' }}>
                    <Sparkle size={18} color="#98FF98" className="svg-glow" />
                  </div>
                  
                  {/* Subtle background glow on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-gal-pink/0 via-gal-pink/0 to-gal-pink/0 group-hover:from-gal-pink/10 group-hover:via-gal-pink/5 group-hover:to-gal-pink/10 transition-all duration-300"></div>
                  
                  <span className="text-base font-gal text-gray-800 font-black relative z-10 flex items-center gap-2">
                    <span className="text-lg">🌐</span>
                    <span>{language === 'en' ? 'Language' : '言語'}:</span>
                  </span>
                  
                  <div className="relative z-10">
                    <button
                      onClick={() => {
                        playClick();
                        toggleLanguage();
                      }}
                      className="bg-win-gray shadow-out px-5 py-2.5 font-pixel text-sm text-black hover:brightness-110 active:shadow-in active:translate-y-[1px] transition-all flex items-center gap-2.5 group relative overflow-hidden border-2 border-win-shadow"
                      title={language === 'en' ? '日本語に切り替え' : 'Switch to English'}
                    >
                      {/* Hover glow effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      
                      <span className="relative z-10 flex items-center gap-2.5">
                        <span className="text-xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">
                          {language === 'en' ? '🇯🇵' : '🇺🇸'}
                        </span>
                        <span className="font-bold text-base">{language === 'en' ? '日本語' : 'English'}</span>
                        <span className="text-sm opacity-70 group-hover:opacity-100 transition-opacity">⇄</span>
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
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

      {/* Auth Modal */}
      {showAuthModal && (
        <AuthModal
          initialMode={authMode}
          onClose={() => setShowAuthModal(false)}
          onSuccess={() => {
            setShowAuthModal(false);
            onGetStarted();
          }}
        />
      )}
    </>
  );
};

