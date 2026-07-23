import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./components/**/*.{js,ts,jsx,tsx,mdx}', './app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Dunkelblau für Flächen und Überschriften
        navy: {
          50: '#f4f7fa',
          700: '#1b2f45',
          800: '#132234',
          900: '#0d1826',
          950: '#080f1a',
        },
        // Dezenter Stahlblau-Akzent
        steel: {
          50: '#eef4fa',
          100: '#d9e7f4',
          200: '#b9d2ea',
          300: '#8bb4da',
          400: '#5a91c5',
          500: '#3a74ac',
          600: '#2f6690',
          700: '#285678',
          800: '#234863',
          900: '#1f3d53',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.022em',
      },
      maxWidth: {
        content: '68rem',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(0.75rem)' },
          to: { opacity: '1', transform: 'none' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
    },
  },
  plugins: [],
};

export default config;
