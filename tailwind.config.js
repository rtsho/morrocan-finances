/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#fef7f4',
          100: '#fdeee8',
          200: '#fad9cc',
          300: '#f6bfa5',
          400: '#f09b73',
          500: '#C1512C', // Deeper terracotta - main brand color
          600: '#B6482C', // Hover state
          700: '#9a3d26',
          800: '#7d3220',
          900: '#60271a',
          950: '#431c14',
        },
        secondary: {
          50: '#f0fdf9',
          100: '#ccfbef',
          200: '#99f6e0',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#2F7F6E', // Dark teal - professional accent
          600: '#2a7260',
          700: '#256552',
          800: '#205844',
          900: '#1b4b36',
          950: '#163e28',
        },
        accent: {
          50: '#fefbf3',
          100: '#fef4e6',
          200: '#fde8cc',
          300: '#fbd9a8',
          400: '#f8c574',
          500: '#E0A937', // Metallic amber - gold-like
          600: '#d19b2f',
          700: '#b8862a',
          800: '#9f7125',
          900: '#865c20',
          950: '#6d471b',
        },
        neutral: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#374151', // Improved body text readability
          800: '#262626',
          900: '#171717',
          950: '#0a0a0a',
        },
        success: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#2E7D32', // Deep green for positive changes
          600: '#2a7230',
          700: '#25672e',
          800: '#205c2c',
          900: '#1b512a',
          950: '#164628',
        },
        danger: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#C62828', // Strong red for negative changes
          600: '#b32424',
          700: '#a02020',
          800: '#8d1c1c',
          900: '#7a1818',
          950: '#671414',
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};