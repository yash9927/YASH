/** @type {import('tailwindcss').Config} */

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#081225",
          navy: "#0D2340",
          blue: "#174B7A",
          accent: "#1CA7E0",
          "accent-dark": "#168BC0",
          light: "#F7FAFC",
          muted: "#66758A",
          border: "#E5EBF2",
        },

        "brand-dark": "#081225",
        "brand-navy": "#0D2340",
        "brand-blue": "#174B7A",
        "brand-accent": "#1CA7E0",
        "brand-accent-dark": "#168BC0",
        "brand-light": "#F7FAFC",
        "brand-muted": "#66758A",
      },

      fontFamily: {
        sans: ["Manrope", "Inter", "sans-serif"],
        display: ["Manrope", "Inter", "sans-serif"],
      },

      boxShadow: {
        soft: "0 20px 60px rgba(8, 18, 37, 0.08)",
        card: "0 16px 40px rgba(8, 18, 37, 0.10)",
        floating: "0 20px 50px rgba(5, 15, 30, 0.18)",
      },

      backgroundImage: {
        "hero-panel":
          "linear-gradient(145deg, #07172D 0%, #0E3560 55%, #1567A0 100%)",
      },

      keyframes: {
        fadeUp: {
          "0%": {
            opacity: "0",
            transform: "translateY(22px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
      },

      animation: {
        "fade-up": "fadeUp 0.7s ease-out forwards",
      },
    },
  },

  plugins: [],
};