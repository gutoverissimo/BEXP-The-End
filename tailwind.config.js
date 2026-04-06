/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#000000",
        foreground: "#ffffff",
        accent: "#FF1E1E", // Subtle red accent from 'The End' contact page
        gray: {
          400: "#9CA3AF",
          500: "#6B7280",
          800: "#1F2937",
          900: "#111827",
        }
      },
      fontFamily: {
        // We'll use local imported fonts or google fonts in index.css
        sans: ['Inter', 'sans-serif'],
        condensed: ['"Oswald"', '"Bebas Neue"', '"Barlow Condensed"', 'sans-serif'], // The End has condensed strong headings
      },
      letterSpacing: {
        widest: '.2em',
      }
    },
  },
  plugins: [],
}
