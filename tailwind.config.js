/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        crimson: ['Crimson Text', 'serif'],
        barlow: ['Barlow', 'sans-serif'],
        ubuntu: ['Ubuntu', 'sans-serif'],
        varela: ['Varela Round', 'sans-serif'],
        belanosima: ['Belanosima', 'sans-serif'],
      },
      colors: {
        main: '#B100F0',
      },
    },
  },
  plugins: [],
};
