/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      // Add your custom color palette here
      colors: {
        'space-cadet': '#10002b',
        'dark-purple': '#240046',
        'purple-base': '#3c096c',
        'purple-light': '#5a189a',
        'medium-purple': '#7b2cbf',
        'amethyst': '#9d4edd',
        'mauve': '#c77dff',
        'lavender': '#e0aaff',
      },
      // Define the keyframes for our animation
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(-4%)' },
          '50%': { transform: 'translateY(4%)' },
        }
      },
      // Make the animation available as a utility class
      animation: {
        float: 'float 6s ease-in-out infinite',
      }
    },
  },
  plugins: [],
};