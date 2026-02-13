/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'electric-blue': '#3b82f6',
        'neon-cyan': '#06b6d4',
      },
      fontFamily: {
        sans: ['Inter', 'Geist', 'sans-serif'],
      },
      backdropBlur: {
        'xl': '24px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'scan': 'scan 3s linear infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '50%': { opacity: '1' },
          '100%': { transform: 'translateY(100%)', opacity: '0' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.5', boxShadow: '0 0 20px rgba(6, 182, 212, 0.3)' },
          '50%': { opacity: '1', boxShadow: '0 0 40px rgba(6, 182, 212, 0.6)' },
        }
      }
    },
  },
  plugins: [],
}
