/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: { DEFAULT: '#C99A3D', dark: '#9A6E20', champagne: '#E8C77A' },
        ink: '#171717', ivory: '#FFFCF6', beige: '#F7F2E8', mist: '#E8E1D5', slate: '#555555',
      },
      boxShadow: { soft: '0 18px 50px rgba(24, 24, 24, 0.08)' },
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'], serif: ['Georgia', 'serif'] },
    },
  },
  plugins: [],
}
