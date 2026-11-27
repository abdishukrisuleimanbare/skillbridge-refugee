/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff8fb',
          100: '#d7eef4',
          200: '#b1dce9',
          300: '#7cc2d9',
          400: '#46a2c4',
          500: '#2785aa',
          600: '#1e6b8f',
          700: '#1c5875',
          800: '#1c4a61',
          900: '#1b3e52',
          950: '#0d2736',
        },
        teal: {
          50: '#effaf8',
          100: '#d7f2ee',
          200: '#b3e5dd',
          300: '#82d0c6',
          400: '#4db3a9',
          500: '#2d968e',
          600: '#227974',
          700: '#1e615e',
          800: '#1c4e4b',
          900: '#1a413f',
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
