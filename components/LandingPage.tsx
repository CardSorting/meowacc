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
  DecorativeBorder,
  KawaiiFlower,
  KawaiiButterfly,
  KawaiiGem,
  KawaiiCandy,
  KawaiiBalloon,
  SwirlPattern,
  StarBurst,
  KawaiiMusicNote,
  KawaiiBow,
  KawaiiCherry,
  KawaiiDonut,
  KawaiiIceCream,
  GradientStar,
  KawaiiPopsicle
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
      
      {/* Solid background color - gradients removed */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#008080] via-[#0080FF] to-[#8000FF] pointer-events-none z-0"></div>
      
      {/* Floating decorative SVG elements in background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-10 left-10 opacity-20 animate-float" style={{ animationDelay: '0s' }}>
          <SwirlPattern size={120} color="#FF69B4" />
        </div>
        <div className="absolute top-20 right-20 opacity-15 animate-float" style={{ animationDelay: '1s' }}>
          <StarBurst size={100} color="#FFD700" />
        </div>
        <div className="absolute bottom-20 left-20 opacity-20 animate-float" style={{ animationDelay: '2s' }}>
          <SwirlPattern size={100} color="#98FF98" />
        </div>
        <div className="absolute bottom-10 right-10 opacity-15 animate-float" style={{ animationDelay: '1.5s' }}>
          <StarBurst size={80} color="#FF69B4" />
        </div>
      </div>
      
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
          <div className="flex flex-col items-center gap-1 w-20 group pointer-events-auto cursor-pointer relative">
            <div className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <Sparkle size={16} color="#FF69B4" className="svg-glow" />
            </div>
            <div className="text-4xl filter drop-shadow-lg mb-1 transition-all duration-300 group-active:translate-y-1 group-hover:scale-125 group-hover:rotate-12">💻</div>
            <span className="text-white bg-gradient-to-r from-[#008080] to-[#00A0A0] text-xs px-2 py-0.5 dotted-border shadow-sm font-pixel group-hover:bg-gradient-to-r group-hover:from-[#00A0A0] group-hover:to-[#008080] transition-all duration-300">My Computer</span>
          </div>
          <div className="flex flex-col items-center gap-1 w-20 group pointer-events-auto cursor-pointer relative">
            <div className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <KawaiiStar size={16} color="#FFD700" className="svg-glow" />
            </div>
            <div className="text-4xl filter drop-shadow-lg mb-1 transition-all duration-300 group-active:translate-y-1 group-hover:scale-125 group-hover:rotate-12">🗑️</div>
            <span className="text-white bg-gradient-to-r from-[#008080] to-[#00A0A0] text-xs px-2 py-0.5 dotted-border shadow-sm font-pixel group-hover:bg-gradient-to-r group-hover:from-[#00A0A0] group-hover:to-[#008080] transition-all duration-300">Recycle Bin</span>
          </div>
          <div className="flex flex-col items-center gap-1 w-20 group pointer-events-auto cursor-pointer relative">
            <div className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <KawaiiHeart size={16} color="#FF69B4" className="svg-glow" />
            </div>
            <div className="text-4xl filter drop-shadow-lg mb-1 transition-all duration-300 group-active:translate-y-1 group-hover:scale-125 group-hover:rotate-12">🌐</div>
            <span className="text-white bg-gradient-to-r from-[#008080] to-[#00A0A0] text-xs px-2 py-0.5 dotted-border shadow-sm font-pixel group-hover:bg-gradient-to-r group-hover:from-[#00A0A0] group-hover:to-[#008080] transition-all duration-300">Internet</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl w-full z-10 animate-fade-in">
          <Window title={t.landingWelcome} icon="🎨" className="shadow-2xl relative">
            {/* Enhanced Holographic Sheen Overlay with multiple layers */}
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/15 to-transparent opacity-50 pointer-events-none animate-shine" style={{ backgroundSize: '200% 200%' }}></div>
            <div className="absolute inset-0 bg-gradient-to-tl from-transparent via-white/10 to-transparent opacity-40 pointer-events-none animate-shine" style={{ backgroundSize: '200% 200%', animationDelay: '1.5s' }}></div>
            
            {/* Enhanced glow border effect with animation */}
            <div className="absolute -inset-1 bg-gradient-to-r from-gal-pink/30 via-purple-500/30 to-blue-400/30 rounded-sm blur-md opacity-60 animate-pulse"></div>
            <div className="absolute -inset-2 bg-gradient-to-l from-blue-400/20 via-purple-500/20 to-gal-pink/20 rounded-sm blur-lg opacity-40"></div>
            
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
              <div className="text-center mb-16 relative">
                {/* Enhanced Corner decorations with multiple layers */}
                <div className="absolute -top-6 -left-6 opacity-50 animate-pulse hidden md:block">
                  <CornerBrackets size={60} color="#FF69B4" />
                  <div className="absolute top-2 left-2">
                    <KawaiiFlower size={24} color="#FFB6C1" className="svg-glow" />
                  </div>
                </div>
                <div className="absolute -top-6 -right-6 opacity-50 animate-pulse hidden md:block" style={{ transform: 'scaleX(-1)' }}>
                  <CornerBrackets size={60} color="#FF69B4" />
                  <div className="absolute top-2 left-2">
                    <KawaiiFlower size={24} color="#FFB6C1" className="svg-glow" />
                  </div>
                </div>
                
                {/* Floating decorative elements around hero */}
                <div className="absolute -left-8 top-1/4 opacity-30 animate-float hidden lg:block" style={{ animationDelay: '0.5s' }}>
                  <KawaiiButterfly size={48} />
                </div>
                <div className="absolute -right-8 top-1/3 opacity-30 animate-float hidden lg:block" style={{ animationDelay: '1s' }}>
                  <KawaiiBalloon size={56} color="#FFB6C1" />
                </div>
                
                <div className="relative inline-block mb-10">
                  {/* Main emoji with enhanced glow and effects */}
                  <div className="relative">
                    <div className="text-8xl md:text-[12rem] mb-4 animate-bounce relative z-20 drop-shadow-2xl filter" style={{ 
                      filter: 'drop-shadow(0 0 20px rgba(255,105,180,0.5)) drop-shadow(0 0 40px rgba(255,105,180,0.3))'
                    }}>🎨</div>
                    {/* Enhanced glow layers with color */}
                    <div className="absolute inset-0 text-8xl md:text-[12rem] blur-3xl opacity-50 animate-pulse z-10" style={{ 
                      filter: 'blur(40px)',
                      color: '#FF69B4'
                    }}>🎨</div>
                    <div className="absolute inset-0 text-8xl md:text-[12rem] blur-2xl opacity-40 animate-pulse z-0" style={{ 
                      filter: 'blur(30px)',
                      color: '#FFD700',
                      animationDelay: '0.5s' 
                    }}>🎨</div>
                    <div className="absolute inset-0 text-8xl md:text-[12rem] blur-xl opacity-30 animate-pulse z-0" style={{ 
                      filter: 'blur(20px)',
                      color: '#98FF98',
                      animationDelay: '1s' 
                    }}>🎨</div>
                    
                    {/* Enhanced orbiting SVG elements with more variety */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-spin-slow" style={{ animationDuration: '10s' }}>
                      <Sparkle size={40} color="#FF69B4" className="svg-glow" />
                    </div>
                    <div className="absolute bottom-0 right-0 animate-spin-slow" style={{ animationDuration: '8s', animationDirection: 'reverse' }}>
                      <KawaiiStar size={36} color="#FFD700" className="svg-glow" />
                    </div>
                    <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 animate-spin-slow" style={{ animationDuration: '12s' }}>
                      <KawaiiHeart size={32} color="#FF69B4" className="svg-glow" />
                    </div>
                    <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 animate-spin-slow" style={{ animationDuration: '9s', animationDirection: 'reverse' }}>
                      <Sparkle size={34} color="#98FF98" className="svg-glow" />
                    </div>
                    <div className="absolute top-1/4 right-1/4 animate-spin-slow" style={{ animationDuration: '7s' }}>
                      <KawaiiGem size={28} color="#FFB6C1" className="svg-glow" />
                    </div>
                    <div className="absolute bottom-1/4 left-1/4 animate-spin-slow" style={{ animationDuration: '11s', animationDirection: 'reverse' }}>
                      <KawaiiCandy className="svg-glow" />
                    </div>
                  </div>
                </div>
                
                {/* Enhanced decorative divider with more elements */}
                <div className="flex items-center justify-center gap-6 mb-8">
                  <div className="flex flex-col items-center gap-2">
                    <KawaiiSun size={40} className="animate-pulse" />
                    <KawaiiMusicNote size={24} color="#FFD700" className="opacity-60" />
                  </div>
                  <Win95Divider size={240} className="hidden md:block" />
                  <div className="flex flex-col items-center gap-2">
                    <KawaiiMoon size={40} className="animate-pulse" style={{ animationDelay: '0.5s' }} />
                    <KawaiiMusicNote size={24} color="#E6E6FA" className="opacity-60" />
                  </div>
                </div>
                
                {/* Enhanced title with gradient text and improved styling */}
                <h1 className="text-5xl md:text-8xl font-gal font-black mb-8 leading-tight relative inline-block">
                  <span className="relative z-10 text-gradient-rainbow text-shadow-outline animate-text-glow">
                    {t.landingTitle}
                  </span>
                  <br />
                  <span className="text-gradient-y2k inline-block relative z-10 text-shadow-rainbow animate-text-glow" style={{ animationDelay: '0.2s' }}>
                    {t.landingTitleHighlight}
                    {/* Enhanced sparkle decorations */}
                    <span className="absolute -top-3 -right-3 animate-bounce">
                      <GradientStar size={36} className="svg-glow" />
                    </span>
                    <span className="absolute -bottom-2 -left-2 animate-bounce" style={{ animationDelay: '0.3s' }}>
                      <KawaiiStar size={28} color="#FFD700" className="svg-glow" />
                    </span>
                    <span className="absolute top-1/2 -right-8 animate-pulse-glow hidden lg:block">
                      <KawaiiBow size={32} color="#FF69B4" className="svg-glow" />
                    </span>
                  </span>
                  {/* Enhanced background glow effect for title */}
                  <div className="absolute inset-0 blur-3xl opacity-40 bg-gradient-kawaii -z-10"></div>
                  <div className="absolute inset-0 blur-xl opacity-30 bg-gradient-holographic -z-10" style={{ animationDelay: '1s' }}></div>
                </h1>
                
                <p className="text-xl md:text-3xl font-gal mb-12 max-w-4xl mx-auto leading-relaxed font-black relative">
                  <span className="text-gradient-sunset text-shadow-glow inline-block">
                    {t.landingSubtitle}
                  </span>
                  {/* Enhanced decorative elements */}
                  <span className="absolute -left-6 top-0 opacity-50 hidden md:block animate-float">
                    <KawaiiCherry size={28} className="svg-glow" />
                  </span>
                  <span className="absolute -right-6 bottom-0 opacity-50 hidden md:block animate-float" style={{ animationDelay: '0.5s' }}>
                    <KawaiiDonut size={32} className="svg-glow" />
                  </span>
                  <span className="absolute top-1/2 -left-8 opacity-40 hidden lg:block animate-float" style={{ animationDelay: '1s' }}>
                    <KawaiiIceCream size={36} className="svg-glow" />
                  </span>
                </p>
                
                {/* Enhanced decorative bottom elements with more variety */}
                <div className="flex items-center justify-center gap-8 mt-12 flex-wrap">
                  <KawaiiCloud size={48} className="animate-float" />
                  <KawaiiFlower size={40} color="#FFB6C1" className="animate-float" style={{ animationDelay: '0.2s' }} />
                  <KawaiiRainbow size={140} className="hidden md:block animate-float" style={{ animationDelay: '0.4s' }} />
                  <KawaiiFlower size={40} color="#98FF98" className="animate-float" style={{ animationDelay: '0.6s' }} />
                  <KawaiiCloud size={48} className="animate-float" style={{ animationDelay: '0.8s' }} />
                </div>
              </div>

              {/* Enhanced Features Grid with Custom SVGs */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                <div className="bg-gradient-to-br from-win-light via-gal-pink/5 to-win-light shadow-out p-10 hover:shadow-[0_0_40px_rgba(255,105,180,0.6)] transition-all duration-500 group relative overflow-hidden border-2 border-transparent hover:border-gradient-pink">
                  {/* Enhanced SVG decorative elements */}
                  <div className="absolute top-3 right-3 opacity-20 group-hover:opacity-70 transition-all duration-500 group-hover:scale-125 group-hover:rotate-12">
                    <GradientStar size={44} className="svg-glow" />
                  </div>
                  <div className="absolute bottom-3 left-3 opacity-10 group-hover:opacity-40 transition-all duration-500 group-hover:scale-110">
                    <KawaiiGem size={36} color="#FFD700" className="svg-glow" />
                  </div>
                  {/* Enhanced hover glow effect with multiple gradients */}
                  <div className="absolute inset-0 bg-gradient-to-br from-gal-pink/0 via-gal-pink/0 to-gal-pink/0 group-hover:from-gal-pink/20 group-hover:via-yellow-200/15 group-hover:to-gal-pink/20 transition-all duration-500"></div>
                  <div className="absolute inset-0 bg-gradient-y2k opacity-0 group-hover:opacity-10 transition-all duration-500"></div>
                  {/* Corner accent with gradient */}
                  <div className="absolute top-0 left-0 w-0 h-0 border-t-[20px] border-t-gal-pink/30 border-r-[20px] border-r-transparent group-hover:border-t-gal-pink/60 transition-all duration-500"></div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-5">
                      <div className="text-6xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 filter drop-shadow-lg">📊</div>
                      <div className="flex flex-col gap-1">
                        <Sparkle className="opacity-60 group-hover:opacity-100 transition-opacity svg-glow" size={24} color="#FF69B4" />
                        <KawaiiMusicNote size={16} color="#FFD700" className="opacity-40 group-hover:opacity-70 transition-opacity" />
                      </div>
                    </div>
                    <h3 className="font-gal font-black mb-4 text-2xl text-gradient-pink text-shadow-glow group-hover:scale-105 transition-all duration-300">{t.featureDataAnalysis}</h3>
                    <p className="text-sm md:text-base font-gal text-gray-800 leading-relaxed font-bold">
                      {t.featureDataAnalysisDesc}
                    </p>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-win-light via-gal-pink/5 to-win-light shadow-out p-10 hover:shadow-[0_0_40px_rgba(255,105,180,0.6)] transition-all duration-500 group relative overflow-hidden border-2 border-transparent hover:border-gradient-pink">
                  <div className="absolute top-3 right-3 opacity-20 group-hover:opacity-70 transition-all duration-500 group-hover:scale-125 group-hover:rotate-12">
                    <KawaiiHeart size={44} color="#FF69B4" className="svg-glow" />
                  </div>
                  <div className="absolute bottom-3 left-3 opacity-10 group-hover:opacity-40 transition-all duration-500 group-hover:scale-110">
                    <KawaiiFlower size={36} color="#FF69B4" className="svg-glow" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-gal-pink/0 via-gal-pink/0 to-gal-pink/0 group-hover:from-gal-pink/20 group-hover:via-pink-200/15 group-hover:to-gal-pink/20 transition-all duration-500"></div>
                  <div className="absolute inset-0 bg-gradient-kawaii opacity-0 group-hover:opacity-10 transition-all duration-500"></div>
                  <div className="absolute top-0 left-0 w-0 h-0 border-t-[20px] border-t-gal-pink/30 border-r-[20px] border-r-transparent group-hover:border-t-gal-pink/60 transition-all duration-500"></div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-5">
                      <div className="text-6xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 filter drop-shadow-lg">✨</div>
                      <div className="flex flex-col gap-1">
                        <KawaiiStar className="opacity-60 group-hover:opacity-100 transition-opacity svg-glow" size={24} color="#FFD700" />
                        <KawaiiCandy className="opacity-40 group-hover:opacity-70 transition-opacity" />
                      </div>
                    </div>
                    <h3 className="font-gal font-black mb-4 text-2xl text-gradient-pink text-shadow-glow group-hover:scale-105 transition-all duration-300">{t.featureKawaiiMagic}</h3>
                    <p className="text-sm md:text-base font-gal text-gray-800 leading-relaxed font-bold">
                      {t.featureKawaiiMagicDesc}
                    </p>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-win-light via-gal-mint/5 to-win-light shadow-out p-10 hover:shadow-[0_0_40px_rgba(152,255,152,0.6)] transition-all duration-500 group relative overflow-hidden border-2 border-transparent hover:border-gradient-pink">
                  <div className="absolute top-3 right-3 opacity-20 group-hover:opacity-70 transition-all duration-500 group-hover:scale-125 group-hover:rotate-12">
                    <Sparkle size={44} color="#98FF98" className="svg-glow" />
                  </div>
                  <div className="absolute bottom-3 left-3 opacity-10 group-hover:opacity-40 transition-all duration-500 group-hover:scale-110">
                    <KawaiiBalloon size={36} color="#98FF98" className="svg-glow" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-gal-mint/0 via-gal-mint/0 to-gal-mint/0 group-hover:from-gal-mint/20 group-hover:via-green-200/15 group-hover:to-gal-mint/20 transition-all duration-500"></div>
                  <div className="absolute inset-0 bg-gradient-sunset opacity-0 group-hover:opacity-10 transition-all duration-500"></div>
                  <div className="absolute top-0 left-0 w-0 h-0 border-t-[20px] border-t-gal-mint/30 border-r-[20px] border-r-transparent group-hover:border-t-gal-mint/60 transition-all duration-500"></div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-5">
                      <div className="text-6xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 filter drop-shadow-lg">🎯</div>
                      <div className="flex flex-col gap-1">
                        <KawaiiHeart className="opacity-60 group-hover:opacity-100 transition-opacity svg-glow" size={24} color="#FF69B4" />
                        <KawaiiGem size={16} color="#98FF98" className="opacity-40 group-hover:opacity-70 transition-opacity" />
                      </div>
                    </div>
                    <h3 className="font-gal font-black mb-4 text-2xl text-gradient-pink text-shadow-glow group-hover:scale-105 transition-all duration-300">{t.featureEasyExport}</h3>
                    <p className="text-sm md:text-base font-gal text-gray-800 leading-relaxed font-bold">
                      {t.featureEasyExportDesc}
                    </p>
                  </div>
                </div>
              </div>

              {/* How It Works Section with Custom SVGs */}
              <div className="mb-16">
                <div className="text-center mb-10">
                  <h2 className="text-4xl md:text-5xl font-gal font-black mb-6 relative inline-block">
                    <span className="text-gradient-rainbow text-shadow-rainbow relative z-10 animate-text-glow">{t.howItWorks}</span>
                    {/* Enhanced background decoration */}
                    <div className="absolute -top-2 -left-2 opacity-40 animate-pulse-glow">
                      <GradientStar size={70} className="svg-glow" />
                    </div>
                    <div className="absolute -bottom-2 -right-2 opacity-40 animate-pulse-glow" style={{ animationDelay: '0.3s' }}>
                      <StarBurst size={60} color="#FF69B4" className="svg-glow" />
                    </div>
                    <div className="absolute top-1/2 -left-4 opacity-30 hidden lg:block animate-float">
                      <KawaiiPopsicle size={40} className="svg-glow" />
                    </div>
                  </h2>
                  {/* Enhanced SVG divider */}
                  <div className="flex items-center justify-center gap-4 my-6">
                    <div className="flex-1 h-1 bg-gradient-to-r from-transparent via-gal-pink/50 to-gal-pink/50"></div>
                    <div className="flex items-center gap-2">
                      <KawaiiStar size={28} color="#FF69B4" className="svg-glow animate-pulse" />
                      <KawaiiHeart size={24} color="#FFD700" className="svg-glow animate-pulse" style={{ animationDelay: '0.3s' }} />
                      <KawaiiStar size={28} color="#98FF98" className="svg-glow animate-pulse" style={{ animationDelay: '0.6s' }} />
                    </div>
                    <div className="flex-1 h-1 bg-gradient-to-l from-transparent via-gal-pink/50 to-gal-pink/50"></div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {[
                    { step: '1', icon: '📤', title: t.stepUpload, desc: t.stepUploadDesc, svg: <Sparkle size={20} color="#FF69B4" />, accent: '#FF69B4' },
                    { step: '2', icon: '🔍', title: t.stepAnalyze, desc: t.stepAnalyzeDesc, svg: <KawaiiStar size={20} color="#FFD700" />, accent: '#FFD700' },
                    { step: '3', icon: '✨', title: t.stepTransform, desc: t.stepTransformDesc, svg: <KawaiiHeart size={20} color="#FF69B4" />, accent: '#FF69B4' },
                    { step: '4', icon: '💾', title: t.stepExport, desc: t.stepExportDesc, svg: <Sparkle size={20} color="#98FF98" />, accent: '#98FF98' },
                  ].map((item, idx) => (
                    <div key={idx} className="bg-win-light shadow-out p-8 text-center group hover:shadow-[0_0_25px_rgba(255,105,180,0.4)] transition-all duration-500 relative border-2 border-transparent hover:border-gal-pink/30 overflow-hidden">
                      {/* Enhanced SVG corner decoration */}
                      <div className="absolute top-2 right-2 opacity-20 group-hover:opacity-60 transition-all duration-500 group-hover:scale-125 group-hover:rotate-12">
                        {item.svg}
                      </div>
                      {/* Additional decorative element */}
                      <div className="absolute bottom-2 left-2 opacity-10 group-hover:opacity-30 transition-all duration-500">
                        <KawaiiGem size={24} color={item.accent} />
                      </div>
                      {/* Hover background effect */}
                      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-transparent group-hover:from-gal-pink/10 group-hover:via-transparent group-hover:to-transparent transition-all duration-500"></div>
                      {/* Enhanced step badge with gradient */}
                      <div className="absolute -top-3 -left-3 w-12 h-12 bg-gradient-kawaii rounded-full flex items-center justify-center text-white font-pixel font-bold text-lg shadow-out group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 border-2 border-white relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-holographic opacity-30"></div>
                        <span className="relative z-10 text-shadow-3d">{item.step}</span>
                      </div>
                      {/* Connecting line (hidden on last item) */}
                      {idx < 3 && (
                        <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-gal-pink/50 to-transparent group-hover:from-gal-pink group-hover:w-8 transition-all duration-500"></div>
                      )}
                      <div className="relative z-10">
                        <div className="text-5xl mb-4 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 filter drop-shadow-md">{item.icon}</div>
                        <h4 className="font-gal font-black mb-2 text-lg text-gradient-pink text-shadow-glow group-hover:scale-105 transition-all duration-300">{item.title}</h4>
                        <p className="text-xs md:text-sm font-gal text-gray-700 leading-relaxed font-bold">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Enhanced CTA Section */}
              <div className="mb-12">
                <div className="bg-gradient-kawaii/30 border-2 border-gradient-rainbow shadow-out p-10 md:p-12 text-center relative overflow-hidden">
                  {/* Enhanced animated background pattern */}
                  <div className="absolute inset-0 opacity-15">
                    <div className="absolute top-0 left-0 w-full h-full bg-glitter"></div>
                  </div>
                  
                  {/* Enhanced floating decorative SVGs */}
                  <div className="absolute top-4 left-4 opacity-40 animate-float">
                    <KawaiiButterfly size={44} className="svg-glow" />
                  </div>
                  <div className="absolute top-4 right-4 opacity-40 animate-float" style={{ animationDelay: '0.5s' }}>
                    <KawaiiBalloon size={48} color="#FFB6C1" className="svg-glow" />
                  </div>
                  <div className="absolute bottom-4 left-4 opacity-40 animate-float" style={{ animationDelay: '1s' }}>
                    <KawaiiFlower size={40} color="#98FF98" className="svg-glow" />
                  </div>
                  <div className="absolute bottom-4 right-4 opacity-40 animate-float" style={{ animationDelay: '1.5s' }}>
                    <KawaiiCandy size={36} className="svg-glow" />
                  </div>
                  <div className="absolute top-1/2 left-8 opacity-30 hidden lg:block animate-float" style={{ animationDelay: '0.3s' }}>
                    <KawaiiPopsicle size={32} className="svg-glow" />
                  </div>
                  <div className="absolute top-1/2 right-8 opacity-30 hidden lg:block animate-float" style={{ animationDelay: '0.8s' }}>
                    <KawaiiIceCream size={36} className="svg-glow" />
                  </div>
                  
                  {/* Corner decorations */}
                  <div className="absolute top-0 left-0 w-0 h-0 border-t-[30px] border-t-gal-pink/20 border-r-[30px] border-r-transparent"></div>
                  <div className="absolute top-0 right-0 w-0 h-0 border-t-[30px] border-t-gal-pink/20 border-l-[30px] border-l-transparent"></div>
                  <div className="absolute bottom-0 left-0 w-0 h-0 border-b-[30px] border-b-gal-pink/20 border-r-[30px] border-r-transparent"></div>
                  <div className="absolute bottom-0 right-0 w-0 h-0 border-b-[30px] border-b-gal-pink/20 border-l-[30px] border-l-transparent"></div>
                  
                  <div className="relative z-10">
                    <h3 className="text-3xl md:text-4xl font-gal font-black mb-6 relative inline-block">
                      <span className="text-gradient-rainbow text-shadow-rainbow animate-text-glow">
                        {t.ctaTitle} <span className="text-gradient-y2k">{t.ctaTitleHighlight}</span>?
                      </span>
                      <span className="ml-3 inline-block animate-bounce-rotate text-4xl filter drop-shadow-lg">🎨</span>
                      {/* Enhanced decorative sparkles */}
                      <span className="absolute -top-2 -right-2">
                        <GradientStar size={32} className="svg-glow animate-pulse-glow" />
                      </span>
                      <span className="absolute -bottom-2 -left-2">
                        <KawaiiStar size={28} color="#FFD700" className="svg-glow animate-pulse-glow" style={{ animationDelay: '0.3s' }} />
                      </span>
                      <span className="absolute top-1/2 -right-4 opacity-60 hidden lg:block animate-float">
                        <KawaiiBow size={36} color="#FF69B4" className="svg-glow" />
                      </span>
                    </h3>
                    <p className="text-lg md:text-xl font-gal mb-8 max-w-3xl mx-auto font-black leading-relaxed">
                      <span className="text-gradient-sunset text-shadow-glow">
                        {t.ctaSubtitle}
                      </span>
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                      <Y2KButton
                        variant="primary"
                        onClick={() => {
                          setAuthMode('signup');
                          setShowAuthModal(true);
                        }}
                        className="min-w-[260px] text-xl py-5 relative overflow-hidden group border-2 border-gradient-rainbow hover:border-gradient-rainbow transition-all duration-300 bg-gradient-kawaii/20 hover:bg-gradient-kawaii/30"
                      >
                        <span className="relative z-10 flex items-center justify-center gap-3">
                          <span className="group-hover:animate-spin-slow inline-block text-3xl filter drop-shadow-lg">🚀</span>
                          <span className="font-bold text-lg text-gradient-pink text-shadow-glow">{t.getStarted}</span>
                          <GradientStar size={24} className="opacity-60 group-hover:opacity-100 transition-opacity svg-glow" />
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-gal-pink/40 via-transparent to-gal-pink/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/0 to-white/0 group-hover:from-white/15 group-hover:via-white/8 group-hover:to-white/15 transition-all duration-300"></div>
                        <div className="absolute inset-0 bg-gradient-holographic opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                      </Y2KButton>
                      <Y2KButton
                        variant="secondary"
                        onClick={() => {
                          setAuthMode('login');
                          setShowAuthModal(true);
                        }}
                        className="min-w-[260px] text-xl py-5 relative overflow-hidden group border-2 border-gradient-pink hover:border-gradient-pink transition-all duration-300 bg-gradient-sunset/20 hover:bg-gradient-sunset/30"
                      >
                        <span className="relative z-10 flex items-center justify-center gap-3">
                          <span className="group-hover:scale-110 transition-transform duration-300 inline-block text-3xl filter drop-shadow-lg">🔑</span>
                          <span className="font-bold text-lg text-gradient-y2k text-shadow-glow">{t.signIn}</span>
                          <KawaiiHeart size={20} color="#FF69B4" className="opacity-60 group-hover:opacity-100 transition-opacity svg-glow" />
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/0 to-white/0 group-hover:from-white/15 group-hover:via-white/8 group-hover:to-white/15 transition-all duration-300"></div>
                        <div className="absolute inset-0 bg-gradient-y2k opacity-0 group-hover:opacity-15 transition-opacity duration-300"></div>
                      </Y2KButton>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enhanced Additional Info with Custom SVGs */}
              <div className="text-center">
                <div className="inline-flex flex-col items-center gap-6">
                  {/* Enhanced decorative border */}
                  <div className="opacity-70 relative">
                    <DecorativeBorder size={320} className="hidden md:block" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <KawaiiFlower size={32} color="#FF69B4" className="svg-glow animate-pulse" />
                    </div>
                  </div>
                  
                  <div className="inline-flex items-center gap-4 bg-gradient-to-r from-win-light via-gal-pink/10 to-win-light shadow-in px-8 py-4 rounded-sm border-2 border-win-shadow relative overflow-hidden group">
                    {/* Animated background shimmer */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-shimmer"></div>
                    
                    {/* Enhanced SVG decorations */}
                    <div className="absolute -left-3 -top-3 animate-pulse-glow">
                      <KawaiiStar size={24} color="#FFD700" className="svg-glow" />
                    </div>
                    <div className="absolute -right-3 -top-3 animate-pulse-glow" style={{ animationDelay: '0.3s' }}>
                      <Sparkle size={24} color="#FF69B4" className="svg-glow" />
                    </div>
                    <div className="absolute -left-3 -bottom-3 animate-pulse-glow" style={{ animationDelay: '0.6s' }}>
                      <KawaiiHeart size={22} color="#FF69B4" className="svg-glow" />
                    </div>
                    <div className="absolute -right-3 -bottom-3 animate-pulse-glow" style={{ animationDelay: '0.9s' }}>
                      <KawaiiGem size={22} color="#98FF98" className="svg-glow" />
                    </div>
                    
                    {/* Additional floating elements */}
                    <div className="absolute top-0 left-1/4 opacity-40 animate-float">
                      <KawaiiCandy />
                    </div>
                    <div className="absolute bottom-0 right-1/4 opacity-40 animate-float" style={{ animationDelay: '0.5s' }}>
                      <KawaiiMusicNote size={20} color="#FF69B4" />
                    </div>
                    
                    <span className="text-xl animate-pulse-glow relative z-10">
                      <Sparkle size={24} color="#FF69B4" className="svg-glow" />
                    </span>
                    <p className="text-base md:text-lg font-gal text-gray-800 font-black relative z-10">
                      {t.freeToUse}
                    </p>
                    <span className="text-xl animate-pulse-glow relative z-10" style={{ animationDelay: '0.5s' }}>
                      <Sparkle size={24} color="#FF69B4" className="svg-glow" />
                    </span>
                  </div>
                  
                  <div className="opacity-70 relative">
                    <DecorativeBorder size={320} className="hidden md:block" style={{ transform: 'scaleY(-1)' }} />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <KawaiiFlower size={32} color="#98FF98" className="svg-glow animate-pulse" style={{ animationDelay: '0.3s' }} />
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Language Switcher - Enhanced Integrated Section */}
              <div className="mt-12 flex justify-center">
                <div className="inline-flex items-center gap-5 bg-gradient-to-r from-win-light via-gal-pink/5 to-win-light shadow-out px-8 py-5 border-2 border-win-shadow relative group overflow-visible">
                  {/* Enhanced Decorative SVG elements */}
                  <div className="absolute -left-3 -top-3 opacity-70 group-hover:opacity-100 transition-opacity animate-pulse-glow">
                    <KawaiiStar size={24} color="#FFD700" className="svg-glow" />
                  </div>
                  <div className="absolute -right-3 -top-3 opacity-70 group-hover:opacity-100 transition-opacity animate-pulse-glow" style={{ animationDelay: '0.3s' }}>
                    <Sparkle size={24} color="#FF69B4" className="svg-glow" />
                  </div>
                  <div className="absolute -left-3 -bottom-3 opacity-70 group-hover:opacity-100 transition-opacity animate-pulse-glow" style={{ animationDelay: '0.6s' }}>
                    <KawaiiHeart size={22} color="#FF69B4" className="svg-glow" />
                  </div>
                  <div className="absolute -right-3 -bottom-3 opacity-70 group-hover:opacity-100 transition-opacity animate-pulse-glow" style={{ animationDelay: '0.9s' }}>
                    <KawaiiGem size={22} color="#98FF98" className="svg-glow" />
                  </div>
                  
                  {/* Enhanced background glow on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-gal-pink/0 via-gal-pink/0 to-gal-pink/0 group-hover:from-gal-pink/15 group-hover:via-purple-200/10 group-hover:to-gal-pink/15 transition-all duration-500"></div>
                  
                  {/* Corner accents */}
                  <div className="absolute top-0 left-0 w-0 h-0 border-t-[15px] border-t-gal-pink/20 border-r-[15px] border-r-transparent group-hover:border-t-gal-pink/40 transition-all duration-500"></div>
                  <div className="absolute top-0 right-0 w-0 h-0 border-t-[15px] border-t-gal-pink/20 border-l-[15px] border-l-transparent group-hover:border-t-gal-pink/40 transition-all duration-500"></div>
                  
                  <span className="text-lg font-gal font-black relative z-10 flex items-center gap-3">
                    <span className="text-2xl filter drop-shadow-md">🌐</span>
                    <span className="text-gradient-pink text-shadow-glow">{language === 'en' ? 'Language' : '言語'}:</span>
                  </span>
                  
                  <div className="relative z-10">
                    <button
                      onClick={() => {
                        playClick();
                        toggleLanguage();
                      }}
                      className="bg-win-gray shadow-out px-6 py-3 font-pixel text-sm text-black hover:brightness-110 active:shadow-in active:translate-y-[1px] transition-all flex items-center gap-3 group relative overflow-hidden border-2 border-win-shadow hover:border-gal-pink/30"
                      title={language === 'en' ? '日本語に切り替え' : 'Switch to English'}
                    >
                      {/* Enhanced hover glow effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="absolute inset-0 bg-gradient-to-br from-gal-pink/0 via-gal-pink/0 to-gal-pink/0 group-hover:from-gal-pink/10 group-hover:via-transparent group-hover:to-gal-pink/10 transition-all duration-300"></div>
                      
                      <span className="relative z-10 flex items-center gap-3">
                        <span className="text-2xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-300 filter drop-shadow-md">
                          {language === 'en' ? '🇯🇵' : '🇺🇸'}
                        </span>
                        <span className="font-bold text-base">{language === 'en' ? '日本語' : 'English'}</span>
                        <span className="text-lg opacity-70 group-hover:opacity-100 transition-opacity">⇄</span>
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Window>
        </div>

        {/* Enhanced Taskbar */}
        <div className="fixed bottom-0 left-0 right-0 h-10 bg-gradient-to-r from-win-gray via-[#C8C8C8] to-win-gray shadow-out flex items-center px-2 gap-1 z-50 border-t-2 border-white/30">
          <button className="flex items-center gap-1.5 px-3 py-1 bg-gradient-to-b from-[#D4D4D4] to-win-gray shadow-out active:shadow-in font-bold text-sm hover:brightness-110 active:translate-y-[1px] transition-all duration-200 group relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="font-gal italic font-black relative z-10 flex items-center gap-1.5">
              <span className="text-base group-hover:scale-110 transition-transform duration-300">🪟</span>
              <span>Start</span>
            </span>
          </button>
          <div className="w-[2px] h-7 bg-gradient-to-b from-gray-500 via-gray-400 to-gray-500 mx-1 shadow-in"></div>
          <div className="flex-1 flex items-center gap-1">
            {/* Optional taskbar icons */}
            <div className="flex items-center gap-1 opacity-60">
              <div className="w-6 h-6 bg-win-gray shadow-out flex items-center justify-center text-xs">📁</div>
            </div>
          </div>
          <div className="bg-gradient-to-b from-[#B0B0B0] to-win-gray shadow-in px-4 py-1 text-xs flex items-center gap-2.5 border-2 border-win-shadow">
            <span className="w-5 h-5 flex items-center justify-center text-sm filter drop-shadow-sm">🔈</span>
            <span className="hidden sm:inline font-pixel font-bold text-gray-800">11:59 PM</span>
            {/* Decorative sparkle */}
            <span className="hidden md:inline opacity-40">
              <Sparkle size={12} color="#FF69B4" />
            </span>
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

