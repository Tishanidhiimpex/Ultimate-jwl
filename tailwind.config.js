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
        // Dark luxury palette (home page): matches jewellery photos shot on black
        noir: { DEFAULT: '#0a0a0b', 50: '#121214', 100: '#1a1a1d' },
        champagne: '#e6cf9c',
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
        // dark shadow: a navy tint would look like a pale glow on the black site
        // named 'deep', not 'soft': 'soft' is also a cream colour, and shadow-soft then drew a cream glow
        deep: '0 24px 50px -24px rgba(0, 0, 0, 0.9)',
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
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        shimmer: {
          from: { backgroundPosition: '200% 0' },
          to: { backgroundPosition: '-200% 0' },
        },
        heroZoom: {
          from: { opacity: '0', transform: 'scale(1.25)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        lineGrow: {
          from: { transform: 'scaleX(0)' },
          to: { transform: 'scaleX(1)' },
        },
        lineDrop: {
          from: { transform: 'scaleY(0)' },
          to: { transform: 'scaleY(1)' },
        },
        scrollLine: {
          '0%': { transform: 'scaleY(0)', transformOrigin: 'top' },
          '50%': { transform: 'scaleY(1)', transformOrigin: 'top' },
          '50.1%': { transform: 'scaleY(1)', transformOrigin: 'bottom' },
          '100%': { transform: 'scaleY(0)', transformOrigin: 'bottom' },
        },
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(30px, -30px, 0)' },
        },
        fadeDown: {
          from: { opacity: '0', transform: 'translateY(-14px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        rise: {
          from: { opacity: '0', transform: 'translateY(40px)', filter: 'blur(8px)' },
          to: { opacity: '1', transform: 'translateY(0)', filter: 'blur(0)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease',
        'fade-up-slow': 'fadeUp 0.9s ease',
        kenburns: 'kenburns 14s ease-in-out infinite alternate',
        progress: 'progress linear forwards',
        draw: 'draw 1.4s ease-out forwards',
        marquee: 'marquee 40s linear infinite',
        shimmer: 'shimmer 7s linear infinite',
        'hero-zoom': 'heroZoom 2.6s cubic-bezier(0.2, 0.7, 0.2, 1) both',
        'line-grow': 'lineGrow 1.2s cubic-bezier(0.77, 0, 0.18, 1) both',
        'line-drop': 'lineDrop 1.8s cubic-bezier(0.77, 0, 0.18, 1) both',
        'scroll-line': 'scrollLine 2.2s cubic-bezier(0.77, 0, 0.18, 1) infinite',
        float: 'float 12s ease-in-out infinite',
        'spin-slow': 'spin 18s linear infinite',
        'fade-down': 'fadeDown 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both',
        rise: 'rise 1s cubic-bezier(0.2, 0.7, 0.2, 1) both',
      },
    },
  },
  plugins: [],
};
