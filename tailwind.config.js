/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'magniko-lime': '#B5F800',
        'magniko-blue': '#0036FF',
        'magniko-light-lime': '#C1FF1A',
        'magniko-pink': '#FF00AE',
        'magniko-dark': '#050510',
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        syncopate: ['Syncopate', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      animation: {
        'glow-pulse': 'glow-pulse 2s infinite ease-in-out',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { opacity: 0.8, filter: 'brightness(1)' },
          '50%': { opacity: 1, filter: 'brightness(1.5)' },
        }
      }
    },
  },
  plugins: [],
}
