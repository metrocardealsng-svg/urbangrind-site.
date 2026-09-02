/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#060606',
          900: '#0a0a0a',
          800: '#121212',
          700: '#1a1a1a',
          600: '#242424',
          500: '#333333',
        },
        bone: {
          100: '#F7F5F0',
          200: '#EDEAE2',
          400: '#B8B4AA',
          600: '#7A776F',
        },
        volt: {
          400: '#D9FF6B',
          500: '#CBFF3D',
          600: '#A6D923',
        },
      },
      fontFamily: {
        display: ['"Anton"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        widest: '0.3em',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        scrollcue: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '50%': { opacity: '1' },
          '100%': { transform: 'translateY(100%)', opacity: '0' },
        },
      },
      animation: {
        marquee: 'marquee 22s linear infinite',
        scrollcue: 'scrollcue 1.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
