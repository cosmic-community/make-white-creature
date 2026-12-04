/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFFBF3',
        ink: '#2B2A33',
        peanut: {
          light: '#E7B57A',
          DEFAULT: '#A86A2C',
          dark: '#7A4A1C',
        },
      },
      fontFamily: {
        sans: ['Nunito', 'ui-rounded', 'system-ui', 'sans-serif'],
        display: ['Fredoka', 'ui-rounded', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 24px rgba(43, 42, 51, 0.08)',
        sticker: '0 5px 0 #2B2A33',
      },
      keyframes: {
        fall: {
          '0%': { transform: 'translateY(-10vh)' },
          '100%': { transform: 'translateY(120vh)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        wobble: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        pop: {
          '0%': { opacity: '0', transform: 'scale(0.94)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        glow: {
          '0%, 100%': { opacity: '0.7' },
          '50%': { opacity: '1' },
        },
        blink: {
          '0%, 92%, 100%': { transform: 'scaleY(1)' },
          '95%': { transform: 'scaleY(0.1)' },
        },
      },
      animation: {
        fall: 'fall 2s linear infinite',
        float: 'float 3s ease-in-out infinite',
        wobble: 'wobble 1.6s ease-in-out infinite',
        pop: 'pop 0.45s ease-out both',
        glow: 'glow 3s ease-in-out infinite',
        blink: 'blink 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}