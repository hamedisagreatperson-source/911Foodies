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
          'red-light': '#FF3333',
          black: '#0A0A0A',
          'black-soft': '#1A1A1A',
          white: '#FFFFFF',
          'white-off': '#F5F0E8',
          yellow: '#FFD700',
          blue: '#1A3A8F',
        },
        surface: {
          page: '#F5F0E8',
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
        'comic-red': '4px 4px 0px #E50000',
        'comic-lg': '6px 6px 0px #0A0A0A',
        'comic-hover': '6px 6px 0px #E50000',
      },
      animation: {
        'comic-pop': 'comicPop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'ink-drop': 'inkDrop 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        'burst-in': 'burstIn 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        'float-bob': 'floatBob 3s ease-in-out infinite',
        'pulse-red': 'pulseRed 2s ease-in-out infinite',
        'stamp': 'stampRotate 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },
  plugins: [],
};
export default config;
