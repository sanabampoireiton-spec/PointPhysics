/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // New Green & Neutral Palette
        'sage-green': '#96a78d',     // Muted green for accents and buttons
        'tea-green': '#b6ceb4',      // Lighter green for hover states or backgrounds
        'mint-cream': '#d9e9cf',   // Very light green for card backgrounds
        'off-white': '#f0f0f0',     // Main light background
        'charcoal': '#333333',     // Dark gray for all text
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(-4%)' },
          '50%': { transform: 'translateY(4%)' },
        }
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};