
/** @type {import('tailwindcss').Config} */
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        kg: {
          green: '#2D6A4F',
          lightGreen: '#40916C',
          brown: '#8B6914',
          cream: '#FEFAE0',
          lightCream: '#F5F0E1'
        }
      }
    },
  },
  plugins: [],
}
