/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        "primary": "#2463eb",
        "primary-hover": "#1d4ed8",
        "background-light": "#f6f6f8",
        "background-dark": "#0B0F17",
        "surface-dark": "#1a202e",
        "border-dark": "#242f47",
      },
      fontFamily: {
        "display": ["Space Grotesk", "sans-serif"],
        "body": ["Noto Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
}