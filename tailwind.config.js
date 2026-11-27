/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#f8f7f3',
        'navy-light': '#fffefa',
        ivory: '#202a39',
        gold: {
          DEFAULT: '#a77c19',
          light: '#91680c',
        },
        slate: {
          200: '#344054',
          300: '#475467',
          400: '#667085',
          500: '#475467',
          600: '#667085',
        },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(110deg, #c49a36 0%, #e6ca82 54%, #f0dda9 100%)',
      },
    },
  },
  plugins: [],
}

