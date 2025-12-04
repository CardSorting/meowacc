
import React from 'react';
import { playClick, playHover } from '../services/audio';

interface Y2KButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
}

export const Y2KButton: React.FC<Y2KButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  onClick,
  onMouseEnter,
  ...props 
}) => {
  // Standard Windows Button Base with enhanced styling
  const baseStyles = "font-pixel text-sm md:text-base px-3 py-1 bg-win-gray shadow-out active:shadow-in active:translate-y-[1px] focus:outline-dotted focus:outline-1 focus:outline-black flex items-center justify-center gap-2 transition-all relative overflow-hidden group";
  
  // Variants mainly change text or subtle cues, Win95 buttons were mostly gray
  const variants = {
    primary: "text-black hover:brightness-110", // Standard
    secondary: "text-gray-700 hover:brightness-110",
    danger: "text-black hover:brightness-110",
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    playClick();
    onClick?.(e);
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    playHover();
    onMouseEnter?.(e);
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      {...props}
    >
      {/* Subtle shine effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <span className="relative z-10">{children}</span>
    </button>
  );
};
