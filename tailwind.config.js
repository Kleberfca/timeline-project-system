/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#011efe',
        'gray-dark': '#1a1a1a',
        'gray-medium': '#515151',
        'gray-light': '#aaaaaa',
        'gray-very-light': '#ededed',
      },
      screens: {
        'mobile-small': '480px',
      },
    },
  },
  plugins: [],
}