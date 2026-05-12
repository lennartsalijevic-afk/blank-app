import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        flag: {
          red: '#E41E20',
          'red-dark': '#B81519',
          black: '#0A0A0A',
          gold: '#D4AF37',
        },
        swiss: {
          red: '#DA291C',
          white: '#FFFFFF',
        },
        ink: '#1A1A1A',
        paper: '#FFF8F5',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 10px 30px -10px rgba(228, 30, 32, 0.25)',
        soft: '0 4px 20px -4px rgba(10, 10, 10, 0.12)',
      },
      backgroundImage: {
        'flag-gradient': 'linear-gradient(135deg, #E41E20 0%, #0A0A0A 100%)',
      },
      animation: {
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
