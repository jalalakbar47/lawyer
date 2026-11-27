/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0b1426',
        'navy-light': '#111f37',
        ivory: '#f8f4e9',
        gold: {
          DEFAULT: '#c9a227',
          light: '#e6c65c',
        },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(110deg, #c9a227 0%, #e6c65c 54%, #f0d98a 100%)',
      },
    },
  },
  plugins: [],
}

