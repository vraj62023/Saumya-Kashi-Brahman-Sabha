/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        saffron: {
          light: '#FF9E43',
          DEFAULT: '#E65C00',
          dark: '#B34700',
        },
        marigold: {
          light: '#FFE082',
          DEFAULT: '#FFB300',
          dark: '#FF8F00',
        },
        cream: {
          light: '#FFFDF9',
          DEFAULT: '#FAF6F0',
          dark: '#EFEAE2',
        },
        brass: {
          DEFAULT: '#D4AF37',
          light: '#F3E5AB',
          dark: '#AA7C11',
        },
        crimson: {
          DEFAULT: '#800000',
          light: '#A30000',
          dark: '#4A0000',
        }
      },
      fontFamily: {
        serif: ['Lora', 'serif'],
        sans: ['Outfit', 'sans-serif'],
      },
      animation: {
        'diya-glow': 'diya-glow 4.5s infinite ease-in-out',
        'marquee': 'marquee 38s linear infinite',
      },
      keyframes: {
        'diya-glow': {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.95', filter: 'drop-shadow(0 2px 6px rgba(230, 92, 0, 0.45))' },
          '50%': { transform: 'scale(1.04)', opacity: '1', filter: 'drop-shadow(0 2px 10px rgba(255, 179, 0, 0.7))' },
        },
        'marquee': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(-100%)' }
        }
      }
    },
  },
  plugins: [],
}
