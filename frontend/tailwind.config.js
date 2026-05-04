/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f6f2ff',
          100: '#efe6ff',
          200: '#e3d2ff',
          500: '#8756e8',
          600: '#7547d1',
          700: '#613aad',
        },
      },
    },
  },
  plugins: [],
}

