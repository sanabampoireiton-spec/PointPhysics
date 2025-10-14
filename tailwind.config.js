/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        'space-black': '#0B0C10',
        'deep-blue': '#1F2833',
        'electric-cyan': '#66FCF1',
        'light-gray': '#C5C6C7',
      },
      // ADD THIS NEW FONT FAMILY
      fontFamily: {
        'futuristic': ['Orbitron', 'sans-serif'],
      },
      keyframes: { /* ... existing keyframes ... */ },
      animation: { /* ... existing animations ... */ }
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};