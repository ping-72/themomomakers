/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red:    '#E63946',
          orange: '#F4722B',
          yellow: '#FFBE0B',
          brown:  '#4A2C2A',
          cream:  '#FFF8F0',
          dark:   '#1A0A00',
        },
      },
      fontFamily: {
        heading: ['Sora', 'sans-serif'],
        body:    ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, rgba(26,10,0,0.85) 0%, rgba(74,44,42,0.70) 50%, rgba(230,57,70,0.40) 100%)',
      },
    },
  },
  plugins: [],
}
