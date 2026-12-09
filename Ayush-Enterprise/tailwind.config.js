/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: 'rgb(var(--color-primary-rgb) / <alpha-value>)',
        orange: 'rgb(var(--color-accent-rgb) / <alpha-value>)',
        blue: 'rgb(var(--color-primary-rgb) / <alpha-value>)',
        cobalt: 'rgb(var(--color-primary-dark-rgb) / <alpha-value>)',
        sky: 'rgb(var(--color-primary-rgb) / <alpha-value>)',
        lightgray: 'rgb(var(--color-surface-rgb) / <alpha-value>)',
        brand: {
          primary: 'rgb(var(--color-primary-rgb) / <alpha-value>)',
          'primary-dark': 'rgb(var(--color-primary-dark-rgb) / <alpha-value>)',
          accent: 'rgb(var(--color-accent-rgb) / <alpha-value>)',
          'accent-dark': 'rgb(var(--color-accent-dark-rgb) / <alpha-value>)',
          background: 'rgb(var(--color-background-rgb) / <alpha-value>)',
          surface: 'rgb(var(--color-surface-rgb) / <alpha-value>)',
          text: 'rgb(var(--color-text-rgb) / <alpha-value>)',
          muted: 'rgb(var(--color-text-muted-rgb) / <alpha-value>)',
          border: 'rgb(var(--color-border-rgb) / <alpha-value>)',
        },
        gray: {
          50: 'rgb(var(--color-surface-rgb) / <alpha-value>)',
          100: 'rgb(var(--color-border-rgb) / 0.55)',
          200: 'rgb(var(--color-border-rgb) / <alpha-value>)',
          300: 'rgb(var(--color-border-rgb) / <alpha-value>)',
          400: 'rgb(var(--color-text-muted-rgb) / 0.72)',
          500: 'rgb(var(--color-text-muted-rgb) / <alpha-value>)',
          600: 'rgb(var(--color-text-muted-rgb) / <alpha-value>)',
        },
        red: {
          DEFAULT: 'rgb(var(--color-accent-rgb) / <alpha-value>)',
          500: 'rgb(var(--color-accent-rgb) / <alpha-value>)',
        },
      },
      fontFamily: {
        heading: ['Sora', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
