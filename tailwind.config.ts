import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        midnight: {
          DEFAULT: '#0F1C2C',
          800: '#16263A',
          700: '#1C3047',
          600: '#243B54',
          500: '#30506E',
        },
        lilac: {
          DEFAULT: '#B98FC4',
          dark: '#9B6FAE',
          light: '#D4B8DC',
          deep: '#7E5694',
        },
        gold: {
          DEFAULT: '#C9A876',
          light: '#E0C79B',
          deep: '#A8854F',
        },
        cream: {
          DEFAULT: '#F8F5F0',
          dark: '#EDE7DC',
        },
      },
      fontFamily: {
        heading: ['"Cormorant SC"', '"Cormorant"', 'serif'],
        display: ['"Cormorant"', 'Georgia', 'serif'],
        body: ['Manrope', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.3em',
      },
      boxShadow: {
        soft: '0 24px 60px -20px rgba(0,0,0,0.55)',
        glowLilac: '0 0 30px rgba(185,143,196,0.35)',
        glowGold: '0 0 24px rgba(201,168,118,0.35)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'fade-in': 'fade-in 1s ease-out',
      },
    },
  },
  plugins: [],
};

export default config;
