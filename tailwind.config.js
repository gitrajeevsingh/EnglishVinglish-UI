/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class', // Enable class-based dark mode
  theme: {
    extend: {
      colors: {
        // Dark Mode Color Palette
        dark: {
          background: '#121212',
          surface: '#1E1E1E',
          text: '#E0E0E0',
          border: '#333333',
          accent: '#BB86FC',
        },
        // Primary Color Palette (Navy Blue)
        primary: {
          50: '#E3F2FD',   // Lightest Navy Blue
          100: '#BBDEFB',  // Light Navy Blue
          200: '#90CAF9',  // Soft Navy Blue
          300: '#64B5F6',  // Medium Navy Blue
          400: '#42A5F5',  // Deep Navy Blue
          500: '#2196F3',  // Primary Navy Blue
          600: '#1E88E5',  // Slightly darker for depth
          700: '#1976D2',  // Darkest Navy Blue
          800: '#1565C0',  // Very Dark Navy Blue
          900: '#0D47A1',  // Almost Black Navy Blue
        },
        // Secondary Color Palette (Charcoal Gray)
        secondary: {
          50: '#E0E0E0',   // Lightest Charcoal Gray
          100: '#9E9E9E',  // Light Charcoal Gray
          200: '#757575',  // Soft Charcoal Gray
          300: '#616161',  // Medium Charcoal Gray
          400: '#424242',  // Deep Charcoal Gray
          500: '#37474F',  // Primary Charcoal Gray
          600: '#263238',  // Darker Charcoal Gray
          700: '#1A1A1A',  // Darkest Charcoal Gray
          800: '#121212',  // Almost Black Charcoal Gray
          900: '#0A0A0A',  // Pure Dark Charcoal Gray
        },
        // Accent Color Palette (Burnt Orange)
        accent: {
          50: '#FFF3E0',   // Lightest Burnt Orange
          100: '#FFE0B2',  // Light Burnt Orange
          200: '#FFCC80',  // Soft Burnt Orange
          300: '#FFB74D',  // Medium Burnt Orange
          400: '#FFA726',  // Deep Burnt Orange
          500: '#FF8C00',  // Primary Burnt Orange
          600: '#FF7F50',  // Slightly lighter for hover
          700: '#FF6347',  // Darkest Burnt Orange
          800: '#FF4500',  // Very Dark Burnt Orange
          900: '#FF3300',  // Almost Red Burnt Orange
        },
        // Neutral Color Palette (Light Ivory)
        neutral: {
          50: '#FAF3E0',   // Light Ivory Background
          100: '#F5F5F5',  // Lightest Gray
          200: '#EEEEEE',  // Light Gray
          300: '#E0E0E0',  // Soft Gray
          400: '#BDBDBD',  // Medium Gray
          500: '#9E9E9E',  // Gray
          600: '#757575',  // Dark Gray
          700: '#616161',  // Darker Gray
          800: '#424242',  // Very Dark Gray
          900: '#212121',  // Almost Black Gray
        }
      },
      animation: {
        'rotate-in': 'rotate-in 0.5s ease-out'
      },
      keyframes: {
        'rotate-in': {
          '0%': { transform: 'rotate(-180deg) scale(0.5)', opacity: '0' },
          '100%': { transform: 'rotate(0) scale(1)', opacity: '1' }
        }
      },
      boxShadow: {
        'elegant': '0 4px 6px -1px rgba(26, 35, 126, 0.1), 0 2px 4px -1px rgba(26, 35, 126, 0.06)',
        'hover': '0 10px 15px -3px rgba(26, 35, 126, 0.15), 0 4px 6px -2px rgba(26, 35, 126, 0.1)',
        'dark-soft': '0 4px 6px -1px rgba(255, 255, 255, 0.1), 0 2px 4px -1px rgba(255, 255, 255, 0.06)',
        'dark-hard': '0 10px 15px -3px rgba(255, 255, 255, 0.1), 0 4px 6px -2px rgba(255, 255, 255, 0.05)',
      },
      transitionProperty: {
        'elegant': 'all 0.3s ease-in-out',
        'colors-all': 'color, background-color, border-color, text-decoration-color, fill, stroke, background, box-shadow'
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
        'display': ['Poppins', 'sans-serif']
      },
    },
  },
  plugins: [
    // Optional: Add custom dark mode utilities
    function({ addBase, theme }) {
      addBase({
        'body': { 
          '@apply transition-colors-all duration-300 ease-in-out': {} 
        },
        '.dark': {
          'background-color': theme('colors.dark.background'),
          'color': theme('colors.dark.text'),
        }
      })
    }
  ],
};