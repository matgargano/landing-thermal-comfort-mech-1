/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,vue}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#0840A1',
        'secondary': '#012169',
        'accent': '#F20E0E',
        'text-gray': '#1F2937'
      }
    },
  },
  plugins: [],
}