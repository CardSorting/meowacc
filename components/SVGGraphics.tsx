import React from 'react';

interface SVGProps {
  className?: string;
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}

// Kawaii Sparkle SVG
export const Sparkle: React.FC<SVGProps> = ({ className = '', size = 24, color = '#FF69B4', style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
  >
    <path
      d="M12 2L13.5 8.5L20 10L13.5 11.5L12 18L10.5 11.5L4 10L10.5 8.5L12 2Z"
      fill={color}
      stroke="#000"
      strokeWidth="0.5"
    />
    <circle cx="12" cy="10" r="1.5" fill="#FFF" />
  </svg>
);

// Kawaii Star SVG
export const KawaiiStar: React.FC<SVGProps> = ({ className = '', size = 24, color = '#FFD700', style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
  >
    <path
      d="M12 2L14.5 9L22 11L14.5 13L12 20L9.5 13L2 11L9.5 9L12 2Z"
      fill={color}
      stroke="#000"
      strokeWidth="0.5"
    />
    <circle cx="12" cy="11" r="2" fill="#FFF" />
    <circle cx="12" cy="11" r="1" fill={color} />
  </svg>
);

// Kawaii Heart SVG
export const KawaiiHeart: React.FC<SVGProps> = ({ className = '', size = 24, color = '#FF69B4', style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
  >
    <path
      d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
      fill={color}
      stroke="#000"
      strokeWidth="0.5"
    />
    <circle cx="9" cy="8" r="1.5" fill="#FFF" />
    <circle cx="15" cy="8" r="1.5" fill="#FFF" />
  </svg>
);

// Windows 95 Style Corner Brackets
export const CornerBrackets: React.FC<SVGProps & { style?: React.CSSProperties }> = ({ 
  className = '', 
  size = 40, 
  color = '#FF69B4',
  style 
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
  >
    <path
      d="M5 5 L5 15 L15 15"
      stroke={color}
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M5 5 L15 5 L15 15"
      stroke={color}
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

// Kawaii Cat Face SVG
export const KawaiiCat: React.FC<SVGProps> = ({ className = '', size = 48, color = '#FFB6C1' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Face */}
    <circle cx="24" cy="24" r="18" fill={color} stroke="#000" strokeWidth="1.5" />
    {/* Left ear */}
    <path d="M12 12 L18 8 L18 16 Z" fill={color} stroke="#000" strokeWidth="1.5" />
    {/* Right ear */}
    <path d="M30 8 L36 12 L30 16 Z" fill={color} stroke="#000" strokeWidth="1.5" />
    {/* Left eye */}
    <ellipse cx="18" cy="22" rx="3" ry="4" fill="#000" />
    <circle cx="18" cy="21" r="1.5" fill="#FFF" />
    {/* Right eye */}
    <ellipse cx="30" cy="22" rx="3" ry="4" fill="#000" />
    <circle cx="30" cy="21" r="1.5" fill="#FFF" />
    {/* Nose */}
    <path d="M24 26 L22 28 L26 28 Z" fill="#FF69B4" stroke="#000" strokeWidth="0.5" />
    {/* Mouth */}
    <path d="M22 30 Q24 32 26 30" stroke="#000" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    {/* Cheeks */}
    <circle cx="12" cy="26" r="2" fill="#FF69B4" opacity="0.6" />
    <circle cx="36" cy="26" r="2" fill="#FF69B4" opacity="0.6" />
  </svg>
);

// Kawaii Rainbow SVG
export const KawaiiRainbow: React.FC<SVGProps> = ({ className = '', size = 64, style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
  >
    <path
      d="M4 28 Q32 4 60 28"
      stroke="#FF69B4"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M6 26 Q32 6 58 26"
      stroke="#FFB6C1"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M8 24 Q32 8 56 24"
      stroke="#98FF98"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
    <circle cx="16" cy="20" r="1.5" fill="#FFD700" />
    <circle cx="48" cy="20" r="1.5" fill="#FFD700" />
  </svg>
);

// Windows 95 Style Divider
export const Win95Divider: React.FC<SVGProps> = ({ className = '', size = 200, color = '#808080' }) => (
  <svg
    width={size}
    height="4"
    viewBox="0 0 200 4"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <rect x="0" y="0" width="200" height="1" fill="#FFFFFF" />
    <rect x="0" y="1" width="200" height="1" fill="#DFDFDF" />
    <rect x="0" y="2" width="200" height="1" fill="#808080" />
    <rect x="0" y="3" width="200" height="1" fill="#000000" />
  </svg>
);

// Kawaii Cloud SVG
export const KawaiiCloud: React.FC<SVGProps> = ({ className = '', size = 48, color = '#E6E6FA', style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
  >
    <path
      d="M36 16 C36 20 32 24 28 24 L12 24 C8 24 4 20 4 16 C4 12 8 8 12 8 C12 4 16 0 20 0 C24 0 28 4 28 8 C32 8 36 12 36 16 Z"
      fill={color}
      stroke="#000"
      strokeWidth="1"
    />
    <circle cx="16" cy="16" r="2" fill="#FFF" />
    <circle cx="24" cy="16" r="2" fill="#FFF" />
    <circle cx="32" cy="16" r="2" fill="#FFF" />
  </svg>
);

// Kawaii Sun SVG
export const KawaiiSun: React.FC<SVGProps> = ({ className = '', size = 40, color = '#FFD700', style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
  >
    <circle cx="20" cy="20" r="10" fill={color} stroke="#000" strokeWidth="1" />
    <circle cx="20" cy="20" r="6" fill="#FFF" />
    {/* Rays */}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
      const rad = (angle * Math.PI) / 180;
      const x1 = 20 + Math.cos(rad) * 12;
      const y1 = 20 + Math.sin(rad) * 12;
      const x2 = 20 + Math.cos(rad) * 18;
      const y2 = 20 + Math.sin(rad) * 18;
      return (
        <line
          key={i}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
        />
      );
    })}
  </svg>
);

// Kawaii Moon SVG
export const KawaiiMoon: React.FC<SVGProps> = ({ className = '', size = 40, color = '#E6E6FA', style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
  >
    <path
      d="M20 4 C12 4 6 10 6 18 C6 26 12 32 20 32 C20 28 18 24 16 22 C18 20 20 16 20 12 C20 8 20 6 20 4 Z"
      fill={color}
      stroke="#000"
      strokeWidth="1"
    />
    <circle cx="16" cy="18" r="1.5" fill="#000" />
    <circle cx="20" cy="22" r="1.5" fill="#000" />
    <circle cx="18" cy="26" r="1" fill="#000" />
  </svg>
);

// Decorative Border Pattern
export const DecorativeBorder: React.FC<SVGProps> = ({ className = '', size = 200 }) => (
  <svg
    width={size}
    height="20"
    viewBox="0 0 200 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {[...Array(10)].map((_, i) => (
      <g key={i}>
        <circle cx={i * 20 + 10} cy="10" r="3" fill="#FF69B4" stroke="#000" strokeWidth="0.5" />
        <path
          d={`M${i * 20 + 10} 7 L${i * 20 + 10} 13 M${i * 20 + 7} 10 L${i * 20 + 13} 10`}
          stroke="#FF69B4"
          strokeWidth="1"
        />
      </g>
    ))}
  </svg>
);

// Kawaii Flower SVG
export const KawaiiFlower: React.FC<SVGProps> = ({ className = '', size = 48, color = '#FF69B4', style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
  >
    <circle cx="24" cy="24" r="8" fill={color} stroke="#000" strokeWidth="1" />
    <circle cx="24" cy="24" r="4" fill="#FFF" />
    {/* Petals */}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
      const rad = (angle * Math.PI) / 180;
      const x = 24 + Math.cos(rad) * 12;
      const y = 24 + Math.sin(rad) * 12;
      return (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="4"
          fill={color}
          stroke="#000"
          strokeWidth="0.5"
        />
      );
    })}
  </svg>
);

// Kawaii Butterfly SVG
export const KawaiiButterfly: React.FC<SVGProps> = ({ className = '', size = 48, style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
  >
    {/* Left wing */}
    <ellipse cx="16" cy="24" rx="8" ry="12" fill="#FF69B4" stroke="#000" strokeWidth="1" />
    <ellipse cx="16" cy="24" rx="4" ry="6" fill="#FFB6C1" />
    {/* Right wing */}
    <ellipse cx="32" cy="24" rx="8" ry="12" fill="#FF69B4" stroke="#000" strokeWidth="1" />
    <ellipse cx="32" cy="24" rx="4" ry="6" fill="#FFB6C1" />
    {/* Body */}
    <ellipse cx="24" cy="24" rx="2" ry="16" fill="#000" />
    {/* Antennae */}
    <line x1="24" y1="8" x2="22" y2="12" stroke="#000" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="24" y1="8" x2="26" y2="12" stroke="#000" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="22" cy="12" r="1.5" fill="#000" />
    <circle cx="26" cy="12" r="1.5" fill="#000" />
  </svg>
);

// Kawaii Diamond/Gem SVG
export const KawaiiGem: React.FC<SVGProps> = ({ className = '', size = 32, color = '#98FF98', style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
  >
    <path
      d="M16 4 L24 12 L20 28 L12 28 L8 12 Z"
      fill={color}
      stroke="#000"
      strokeWidth="1"
    />
    <path
      d="M16 4 L8 12 L12 28 M16 4 L24 12 L20 28"
      stroke="#FFF"
      strokeWidth="1"
      opacity="0.5"
    />
    <circle cx="16" cy="16" r="2" fill="#FFF" />
  </svg>
);

// Kawaii Candy SVG
export const KawaiiCandy: React.FC<SVGProps> = ({ className = '', size = 32, style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
  >
    <rect x="8" y="12" width="16" height="8" rx="4" fill="#FF69B4" stroke="#000" strokeWidth="1" />
    <rect x="8" y="12" width="16" height="8" rx="4" fill="url(#candyGradient)" />
    <line x1="12" y1="14" x2="20" y2="14" stroke="#FFF" strokeWidth="1" opacity="0.6" />
    <line x1="12" y1="18" x2="20" y2="18" stroke="#FFF" strokeWidth="1" opacity="0.6" />
    <defs>
      <linearGradient id="candyGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#FF69B4" />
        <stop offset="50%" stopColor="#FFB6C1" />
        <stop offset="100%" stopColor="#FF69B4" />
      </linearGradient>
    </defs>
  </svg>
);

// Kawaii Balloon SVG
export const KawaiiBalloon: React.FC<SVGProps> = ({ className = '', size = 40, color = '#FF69B4', style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
  >
    <ellipse cx="20" cy="18" rx="10" ry="14" fill={color} stroke="#000" strokeWidth="1" />
    <ellipse cx="20" cy="18" rx="6" ry="8" fill="#FFF" opacity="0.3" />
    <line x1="20" y1="32" x2="20" y2="40" stroke="#000" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M18 38 Q20 36 22 38" stroke="#000" strokeWidth="1" fill="none" />
  </svg>
);

// Decorative Swirl Pattern
export const SwirlPattern: React.FC<SVGProps> = ({ className = '', size = 100, color = '#FF69B4', style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
  >
    <path
      d="M50 50 Q30 30 20 50 T50 80 T80 50 T50 20 Z"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      opacity="0.4"
    />
    <circle cx="50" cy="50" r="3" fill={color} />
  </svg>
);

// Kawaii Star Burst
export const StarBurst: React.FC<SVGProps> = ({ className = '', size = 60, color = '#FFD700', style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 60 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
  >
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => {
      const rad = (angle * Math.PI) / 180;
      const x1 = 30 + Math.cos(rad) * 15;
      const y1 = 30 + Math.sin(rad) * 15;
      const x2 = 30 + Math.cos(rad) * 25;
      const y2 = 30 + Math.sin(rad) * 25;
      return (
        <line
          key={i}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
        />
      );
    })}
    <circle cx="30" cy="30" r="8" fill={color} stroke="#000" strokeWidth="1" />
    <circle cx="30" cy="30" r="4" fill="#FFF" />
  </svg>
);

// Kawaii Music Note
export const KawaiiMusicNote: React.FC<SVGProps> = ({ className = '', size = 32, color = '#FF69B4', style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
  >
    <path
      d="M12 8 L12 20 Q12 24 16 24 Q20 24 20 20 Q20 16 16 16 Q12 16 12 20"
      stroke={color}
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
    <circle cx="20" cy="20" r="3" fill={color} stroke="#000" strokeWidth="1" />
    <circle cx="12" cy="8" r="2" fill={color} stroke="#000" strokeWidth="1" />
  </svg>
);

// Kawaii Bow SVG
export const KawaiiBow: React.FC<SVGProps> = ({ className = '', size = 40, color = '#FF69B4', style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
  >
    <path
      d="M20 8 Q12 12 12 20 Q12 28 20 32 Q28 28 28 20 Q28 12 20 8 Z"
      fill={color}
      stroke="#000"
      strokeWidth="1"
    />
    <circle cx="20" cy="20" r="4" fill="#FFF" />
    <circle cx="20" cy="20" r="2" fill={color} />
    <path d="M20 8 L20 32" stroke="#FFF" strokeWidth="1" opacity="0.5" />
  </svg>
);

// Kawaii Cherry SVG
export const KawaiiCherry: React.FC<SVGProps> = ({ className = '', size = 32, style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
  >
    <circle cx="12" cy="16" r="8" fill="#FF69B4" stroke="#000" strokeWidth="1" />
    <circle cx="20" cy="16" r="8" fill="#FF1493" stroke="#000" strokeWidth="1" />
    <path d="M12 8 Q16 4 20 8" stroke="#000" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <circle cx="10" cy="14" r="1.5" fill="#FFF" />
    <circle cx="22" cy="14" r="1.5" fill="#FFF" />
  </svg>
);

// Kawaii Donut SVG
export const KawaiiDonut: React.FC<SVGProps> = ({ className = '', size = 40, style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
  >
    <circle cx="20" cy="20" r="12" fill="#8B4513" stroke="#000" strokeWidth="1" />
    <circle cx="20" cy="20" r="6" fill="#FFF" />
    <circle cx="20" cy="20" r="6" fill="url(#donutGradient)" />
    <circle cx="16" cy="16" r="2" fill="#FF69B4" />
    <circle cx="24" cy="16" r="2" fill="#FFD700" />
    <circle cx="20" cy="22" r="1.5" fill="#98FF98" />
    <defs>
      <linearGradient id="donutGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFB6C1" />
        <stop offset="50%" stopColor="#FF69B4" />
        <stop offset="100%" stopColor="#FF1493" />
      </linearGradient>
    </defs>
  </svg>
);

// Kawaii Ice Cream SVG
export const KawaiiIceCream: React.FC<SVGProps> = ({ className = '', size = 40, style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
  >
    <path
      d="M20 8 Q12 8 8 16 L8 28 Q8 32 12 32 L28 32 Q32 32 32 28 L32 16 Q28 8 20 8 Z"
      fill="#FFB6C1"
      stroke="#000"
      strokeWidth="1"
    />
    <path
      d="M20 8 Q12 8 8 16 L8 28 Q8 32 12 32 L28 32 Q32 32 32 28 L32 16 Q28 8 20 8 Z"
      fill="url(#iceCreamGradient)"
    />
    <rect x="14" y="32" width="12" height="4" fill="#8B4513" stroke="#000" strokeWidth="1" />
    <circle cx="16" cy="18" r="2" fill="#FF69B4" />
    <circle cx="24" cy="18" r="2" fill="#FFD700" />
    <circle cx="20" cy="22" r="1.5" fill="#98FF98" />
    <defs>
      <linearGradient id="iceCreamGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFB6C1" />
        <stop offset="100%" stopColor="#FF69B4" />
      </linearGradient>
    </defs>
  </svg>
);

// Decorative Gradient Star
export const GradientStar: React.FC<SVGProps> = ({ className = '', size = 48, style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
  >
    <defs>
      <linearGradient id="starGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFD700" />
        <stop offset="50%" stopColor="#FF69B4" />
        <stop offset="100%" stopColor="#98FF98" />
      </linearGradient>
    </defs>
    <path
      d="M24 4 L28 18 L42 18 L30 26 L34 40 L24 32 L14 40 L18 26 L6 18 L20 18 Z"
      fill="url(#starGradient)"
      stroke="#000"
      strokeWidth="1"
    />
    <circle cx="24" cy="24" r="4" fill="#FFF" opacity="0.6" />
  </svg>
);

// Kawaii Popsicle SVG
export const KawaiiPopsicle: React.FC<SVGProps> = ({ className = '', size = 32, style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
  >
    <rect x="10" y="4" width="12" height="24" rx="6" fill="#FF69B4" stroke="#000" strokeWidth="1" />
    <rect x="10" y="4" width="12" height="24" rx="6" fill="url(#popsicleGradient)" />
    <rect x="12" y="28" width="8" height="8" fill="#8B4513" stroke="#000" strokeWidth="1" />
    <circle cx="14" cy="12" r="1.5" fill="#FFF" />
    <circle cx="18" cy="12" r="1.5" fill="#FFF" />
    <path d="M14 16 Q16 18 18 16" stroke="#FFF" strokeWidth="1" fill="none" />
    <defs>
      <linearGradient id="popsicleGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFB6C1" />
        <stop offset="100%" stopColor="#FF69B4" />
      </linearGradient>
    </defs>
  </svg>
);

