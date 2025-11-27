import React from 'react';

interface Y2KButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
}

export const Y2KButton: React.FC<Y2KButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}) => {
  // Standard Windows Button Base
  const baseStyles = "font-pixel text-sm md:text-base px-3 py-1 bg-win-gray shadow-out active:shadow-in active:translate-y-[1px] focus:outline-dotted focus:outline-1 focus:outline-black flex items-center justify-center gap-2";
  
  // Variants mainly change text or subtle cues, Win95 buttons were mostly gray
  const variants = {
    primary: "text-black", // Standard
    secondary: "text-gray-700",
    danger: "text-black",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};