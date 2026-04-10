/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'cyber-cyan':  '#00D1FF',
        'cyber-green': '#39FF14',
        'cyber-bg':    '#050505',
        'neutral': {
          300: '#D4D4D4',
          400: '#A3A3A3',
          500: '#737373',
          600: '#525252',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        mono:    ['"IBM Plex Mono"', 'monospace'],
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 10px rgba(0,209,255,0.3), 0 0 20px rgba(0,209,255,0.1)' },
          '50%':       { boxShadow: '0 0 20px rgba(0,209,255,0.6), 0 0 40px rgba(0,209,255,0.2)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':       { transform: 'translateY(-20px)' },
        },
        'float-delayed': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':       { transform: 'translateY(-14px)' },
        },
        'shine-sweep': {
          '0%':   { backgroundPosition: '200% center' },
          '100%': { backgroundPosition: '-200% center' },
        },
        'gradient-shift': {
          '0%':   { backgroundPosition: '0% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        'scan': {
          '0%':   { transform: 'translateY(-100%)', opacity: '0' },
          '5%':   { opacity: '0.05' },
          '95%':  { opacity: '0.05' },
          '100%': { transform: 'translateY(100vh)', opacity: '0' },
        },
        'blink': {
          '0%, 100%': { opacity: '1' },
          '50%':       { opacity: '0' },
        },
      },
      animation: {
        'glow':           'glow-pulse 2s ease-in-out infinite',
        'float':          'float 6s ease-in-out infinite',
        'float-delayed':  'float-delayed 8s ease-in-out infinite 2s',
        'shine':          'shine-sweep 3s linear infinite',
        'gradient':       'gradient-shift 4s linear infinite',
        'scan':           'scan 8s linear infinite',
        'blink':          'blink 1s step-end infinite',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
