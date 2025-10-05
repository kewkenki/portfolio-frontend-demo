/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        background: '#0f172a',
        surface: '#111827',
        accent: {
          DEFAULT: '#38bdf8',
          soft: '#22d3ee',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'Kanit', 'sans-serif'],
        display: ['Poppins', 'Inter', 'Kanit', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 20px 45px -20px rgba(56, 189, 248, 0.45)',
      },
    },
  },
  plugins: [],
};

