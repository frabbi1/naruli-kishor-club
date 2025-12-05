/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#800020',
          dark: '#600018',
          light: '#A0002A',
        },
        secondary: {
          DEFAULT: '#2C5F7C',
          dark: '#1E4558',
          light: '#3A7A9D',
        },
        accent: {
          DEFAULT: '#D4AF37',
          dark: '#B89429',
          light: '#E4C961',
        },
        highlight: {
          DEFAULT: '#E8B4B8',
          dark: '#D89BA0',
          light: '#F5D5D8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        bengali: ['Noto Sans Bengali', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

