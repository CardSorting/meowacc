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

