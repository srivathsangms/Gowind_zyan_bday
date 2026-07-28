/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: { DEFAULT: '#D4A853', soft: 'rgba(212, 168, 83, 0.12)' },
        rose: { warm: '#C77D8A' },
        lavender: { DEFAULT: '#9B8EC4' },
        surface: 'rgba(16, 12, 28, 0.7)',
        bg: '#08060E',
      },
      fontFamily: {
        body: ['DM Sans', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
        tamil: ['Noto Sans Tamil', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
