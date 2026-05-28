import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#E50000',
          'red-dark': '#B30000',
          'red-light': '#FF4444',
          black: '#0A0A0A',
          'black-soft': '#1A1A1A',
          white: '#FFFFFF',
          'white-off': '#FFF8F0',
          yellow: '#FFD700',
          'yellow-bright': '#FFEC00',
          orange: '#FF6B35',
          'orange-warm': '#FF8C42',
          pink: '#FF2D78',
          blue: '#1A3A8F',
          'blue-bright': '#00B4D8',
          cyan: '#00E5FF',
          green: '#00C853',
          'green-lime': '#76FF03',
          purple: '#7B2FF7',
        },
        surface: {
          page: '#FFF8F0',
          card: '#FFFFFF',
          dark: '#0A0A0A',
          panel: '#1A1A1A',
        },
      },
      fontFamily: {
        display: ['Bangers', 'Impact', 'cursive'],
        headline: ['Permanent Marker', 'cursive'],
        body: ['Comic Neue', 'Nunito', 'sans-serif'],
        arabic: ['Cairo', 'Tajawal', 'sans-serif'],
        mono: ['Courier Prime', 'monospace'],
      },
      boxShadow: {
        'comic': '4px 4px 0px #0A0A0A',
        'comic-sm': '2px 2px 0px #0A0A0A',
        'comic-lg': '6px 6px 0px #0A0A0A',
        'comic-xl': '8px 8px 0px #0A0A0A',
        'comic-red': '4px 4px 0px #E50000',
        'comic-hover': '6px 6px 0px #E50000',
        'glow-red': '0 0 20px rgba(229, 0, 0, 0.4), 0 0 40px rgba(229, 0, 0, 0.2)',
        'glow-yellow': '0 0 20px rgba(255, 215, 0, 0.4)',
        'glow-cyan': '0 0 20px rgba(0, 229, 255, 0.4)',
      },
      animation: {
        'comic-pop': 'comicPop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'ink-drop': 'inkDrop 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        'burst-in': 'burstIn 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        'float-bob': 'floatBob 4s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'stamp': 'stampRotate 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'rainbow-border': 'rainbowBorder 4s linear infinite',
        'text-glow': 'textGlow 3s ease-in-out infinite',
        'bounce-in': 'bounceIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'wiggle': 'wiggle 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      backgroundImage: {
        'gradient-fire': 'linear-gradient(135deg, #E50000, #FF6B35, #FFD700)',
        'gradient-sunset': 'linear-gradient(135deg, #FF2D78, #FF6B35, #FFD700)',
        'gradient-ocean': 'linear-gradient(135deg, #1A3A8F, #00B4D8, #00E5FF)',
        'gradient-neon': 'linear-gradient(135deg, #7B2FF7, #FF2D78, #FF6B35)',
      },
    },
  },
  plugins: [],
};
export default config;
