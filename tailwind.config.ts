import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./App.tsx",
    "./index.tsx",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./hooks/**/*.{js,ts,jsx,tsx}",
    "./utils/**/*.{js,ts,jsx,tsx}",
    "./services/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'pixel': ['"VT323"', 'monospace'],
        'gal': ['"M PLUS Rounded 1c"', 'sans-serif'],
      },
      colors: {
        // Authentic Windows 95/98 Palette
        'win-gray': '#C0C0C0', 
        'win-light': '#FFFFFF',
        'win-shadow': '#808080',
        'win-dark': '#000000',
        'win-blue': '#000080',
        // Kawaii / Gal Accents
        'gal-pink': '#FF69B4',
        'gal-light': '#FFB6C1',
        'gal-mint': '#98FF98',
        'gal-purple': '#E6E6FA',
      },
      boxShadow: {
        // Authentic 2px borders
        'out': 'inset 1px 1px #fff, inset -1px -1px #000, inset 2px 2px #dfdfdf, inset -2px -2px #808080',
        'in': 'inset 1px 1px #000, inset -1px -1px #fff, inset 2px 2px #808080, inset -2px -2px #dfdfdf',
        'flat': '1px 1px 0px #000',
      },
      backgroundImage: {
        'holo': 'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0.4) 100%)',
        'iridescent': 'linear-gradient(45deg, #ff9a9e 0%, #fad0c4 99%, #fad0c4 100%)',
        'stripes': 'repeating-linear-gradient(45deg, #e5e7eb 25%, transparent 25%, transparent 75%, #e5e7eb 75%, #e5e7eb), repeating-linear-gradient(45deg, #e5e7eb 25%, #f9fafb 25%, #f9fafb 75%, #e5e7eb 75%, #e5e7eb)',
        'pattern-grid': 'radial-gradient(#808080 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid-sm': '4px 4px',
      },
      animation: {
        'blink': 'blink 1s steps(2, start) infinite',
        'float': 'float 3s ease-in-out infinite',
        'spin-slow': 'spin 3s linear infinite',
        'progress': 'progress 2s linear infinite',
        'shine': 'shine 3s linear infinite',
      },
      cursor: {
        'pixel': 'crosshair',
        'pointer': 'pointer',
        'wait': 'wait',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
        progress: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(400%)' },
        },
        shine: {
          '0%': { backgroundPosition: '200% center' },
          '100%': { backgroundPosition: '-200% center' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config

