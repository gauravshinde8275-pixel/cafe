/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        espresso: '#2B1B14',
        roast: '#462B1E',
        terracotta: '#C45C3E',
        cream: '#FAF5EE',
        oat: '#F1E6D6',
        latte: '#E5D4BE',
        sage: '#3D6B4F',
      },
    },
  },
  plugins: [],
}
