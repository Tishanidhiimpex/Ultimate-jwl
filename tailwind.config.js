/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}', './public/index.html'],
  theme: {
    container: {
      center: true,
      padding: '1.5rem',
      screens: { '2xl': '1280px' },
    },
    extend: {
      colors: {
        primary: { DEFAULT: '#0f1c2e', light: '#1d2f48' },
        accent: { DEFAULT: '#b8975a', dark: '#9c7c43' },
        soft: '#f7f4ef',
        line: '#e6e1d8',
        muted: '#6b6b6b',
        ink: '#1e1e1e',
      },
      fontFamily: {
        heading: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['Jost', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
      letterSpacing: {
        wide2: '0.12em',
        wide3: '0.2em',
        wide4: '0.3em',
      },
      boxShadow: {
        soft: '0 10px 30px rgba(15, 28, 46, 0.08)',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(4px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        kenburns: {
          '0%': { transform: 'scale(1) translate(0, 0)' },
          '100%': { transform: 'scale(1.12) translate(-2%, -2%)' },
        },
        progress: {
          from: { width: '0%' },
          to: { width: '100%' },
        },
        draw: {
          from: { strokeDashoffset: '1' },
          to: { strokeDashoffset: '0' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease',
        'fade-up-slow': 'fadeUp 0.9s ease',
        kenburns: 'kenburns 14s ease-in-out infinite alternate',
        progress: 'progress linear forwards',
        draw: 'draw 1.4s ease-out forwards',
      },
    },
  },
  plugins: [],
};
