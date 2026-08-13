import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        mist: '#F2F4F1',
        mist2: '#E7EBE6',
        ink: '#111A16',
        jade: '#0F4D3C',
        jade2: '#1E7A5F',
        apricot: '#FF9E6B',
        lilac: '#DCD6F7',
        stone: '#8C948D'
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif']
      },
      borderRadius: {
        bento: '28px',
        pill: '999px'
      },
      letterSpacing: {
        tight2: '-0.035em'
      },
      keyframes: {
        "marquee-lab": {
          '0%': { transform: 'translate3d(0,0,0)' },
          '100%': { transform: 'translate3d(-50%,0,0)' }
        },
        "float-soft": {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-9px)' }
        },
        "wave-bar": {
          '0%, 100%': { transform: 'scaleY(0.35)' },
          '50%': { transform: 'scaleY(1)' }
        }
      },
      animation: {
        "marquee-lab": 'marquee-lab 30s linear infinite',
        "float-soft": 'float-soft 5.5s ease-in-out infinite',
        "wave-bar": 'wave-bar 1s ease-in-out infinite'
      }
    }
  },
  plugins: []
};
export default config;
