/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#4A148C', // Deep Purple
        secondary: '#880E4F', // Deep Red/Maroon
        accent: '#FFD700', // Gold
        dark: '#212529',
        light: '#F8F9FA',
        'text-primary': '#212529',
        'text-secondary': '#6c757d',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Example: You might need to import Google Fonts for this
        serif: ['Merriweather', 'serif'], // Example
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.5s ease-out forwards',
        slideUp: 'slideUp 0.5s ease-out forwards',
      },
    },
  },
  plugins: [],
};