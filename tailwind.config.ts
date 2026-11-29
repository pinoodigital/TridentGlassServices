import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    container: { center: true, padding: { DEFAULT: '1.25rem', lg: '2rem' }, screens: { '2xl': '1280px' } },
    extend: {
      colors: {
        navy: { DEFAULT: '#001736', 900: '#000E22', 800: '#001736', 700: '#0A2547', 600: '#14335C' },
        brand: { DEFAULT: '#FC6E08', 600: '#E35F00', 50: '#FFF3EA' },
        sand: '#F6F4F0',
        ink: '#14161A',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 10px 40px -12px rgba(0,23,54,0.35)',
        card: '0 1px 2px rgba(0,23,54,.06), 0 12px 32px -12px rgba(0,23,54,.18)',
      },
      keyframes: {
        shine: { '0%': { transform: 'translateX(-120%) skewX(-18deg)' }, '100%': { transform: 'translateX(220%) skewX(-18deg)' } },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
      },
      animation: { shine: 'shine 2.4s ease-in-out infinite', marquee: 'marquee 45s linear infinite' },
    },
  },
  future: { hoverOnlyWhenSupported: true },
  plugins: [],
};
export default config;
