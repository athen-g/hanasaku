/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
        heading: ['"Fredoka One"', 'cursive'],
        body: ['Nunito', 'sans-serif'],
        accent: ['"Comic Neue"', 'cursive'],
      },
      colors: {
        // Sakura theme
        sakura: { DEFAULT: '#FF69B4', dark: '#C71585', glow: 'rgba(255,105,180,0.6)' },
        // Grape theme
        grape: { DEFAULT: '#BF5FFF', dark: '#7B00D4', glow: 'rgba(191,95,255,0.6)' },
        // Matrix theme
        matrix: { DEFAULT: '#39FF14', dark: '#008000', glow: 'rgba(57,255,20,0.6)' },
      },
      keyframes: {
        blink: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0' } },
        float: {
          '0%,100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(180deg)' },
        },
        petalFall: {
          '0%': { transform: 'translateY(-10px) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '0.8' },
          '100%': { transform: 'translateY(100vh) rotate(720deg)', opacity: '0' },
        },
        spin: { '100%': { transform: 'rotate(360deg)' } },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        glow: {
          '0%,100%': { textShadow: '0 0 10px var(--accent)' },
          '50%': { textShadow: '0 0 30px var(--accent), 0 0 60px var(--accent)' },
        },
      },
      animation: {
        blink: 'blink 1s step-start infinite',
        float: 'float 3s ease-in-out infinite',
        petalFall: 'petalFall linear infinite',
        spin: 'spin 4s linear infinite',
        glow: 'glow 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
