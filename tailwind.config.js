/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['"Rubik Bubbles"', 'cursive'],
      },
      colors: {
        background: '#1a0b2e',
        surface: '#2d1b4e',
        primary: '#FFFFFF',
        secondary: '#d8b4fe',
      }
    },
  },
  plugins: [],
}
