/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        library: {
          dark: '#1a1a1a',
          paper: '#f5f5f0',
          gold: '#c5a059',
          ink: '#2d2d2d'
        }
      }
    },
  },
  plugins: [],
}
