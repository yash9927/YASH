/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F4F2EC',
        surface: '#F4F2EC',
        ink: '#0A0A0C',
        panel: '#0A0A0C',
        line: 'rgba(10, 10, 12, 0.20)',
        accent: '#0A0A0C',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        display: ['Manrope', 'Inter', 'ui-sans-serif'],
      },
      boxShadow: { glow: '0 18px 60px rgba(10, 10, 12, 0.20)' },
    },
  },
  plugins: [],
};
