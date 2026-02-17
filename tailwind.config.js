/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-red': '#D00000', // Darker red for background/accents
        'brand-yellow': '#FFCC00', // Bright yellow for text/highlights
        'brand-dark': '#0A0A0A', // Deep black
        'brand-gray': '#1F1F1F', // Dark gray for containers
        'brand-orange': '#FF4500', // Fire orange

      },
      fontFamily: {
        'display': ['Titan One', 'cursive'],
        'body': ['Nunito', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
