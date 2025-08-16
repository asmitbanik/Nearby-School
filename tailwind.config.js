/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'portland-orange': '#FF5A36',
        'vivid-yellow': '#FFE145',
        'jade': '#00A86B',
        'dark-gray': '#121212',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      boxShadow: {
        'glow': '0 0 15px rgba(255, 90, 54, 0.5)',
        'glow-yellow': '0 0 15px rgba(255, 225, 69, 0.5)',
        'glow-jade': '0 0 15px rgba(0, 168, 107, 0.5)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};