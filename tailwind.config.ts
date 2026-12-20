import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0C142B',
        night: '#0F0C24',
        pink: { DEFAULT: '#F93576', 600: '#E02060', 50: '#FFF0F5', 100: '#FFE0EA' },
        violet: { DEFAULT: '#8B7FB8', soft: '#F4F2FB' },
        mist: '#F6F6F9',
        line: '#E8E8EF',
        teal: { DEFAULT: '#3E9AA0' },
        gold: { DEFAULT: '#D4A94B' },
      },
      fontFamily: { sans: ['Poppins', 'system-ui', 'sans-serif'] },
      boxShadow: {
        card: '0 10px 40px -12px rgba(12,20,43,.12), 0 2px 6px rgba(12,20,43,.04)',
        pop: '0 20px 60px -15px rgba(249,53,118,.45)',
      },
      letterSpacing: { tightest: '-0.035em' },
      keyframes: {
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        marqueeR: { '0%': { transform: 'translateX(-50%)' }, '100%': { transform: 'translateX(0)' } },
        floaty: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        dash: { to: { strokeDashoffset: '-24' } },
        fadeUp: { from: { opacity: '0', transform: 'translateY(14px)' }, to: { opacity: '1', transform: 'none' } },
      },
      animation: {
        marquee: 'marquee 50s linear infinite',
        marqueeR: 'marqueeR 56s linear infinite',
        floaty: 'floaty 6s ease-in-out infinite',
        dash: 'dash 1.2s linear infinite',
        fadeUp: 'fadeUp .5s ease both',
      },
    },
  },
  plugins: [],
};
export default config;
