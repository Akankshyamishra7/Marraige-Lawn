import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        olive: {
          50: '#f8faf4',
          100: '#edf2e3',
          200: '#d7e0c0',
          300: '#b7c794',
          400: '#94a767',
          500: '#6e8740',
          600: '#577032',
          700: '#46582b',
          800: '#374624',
          900: '#29361c'
        },
        cream: {
          50: '#fffdfa',
          100: '#fff6ec',
          200: '#f7e7cf',
          300: '#f1d9b0',
          400: '#e6c28a',
          500: '#d8a85f',
          600: '#b87f44',
          700: '#8e5f33',
          800: '#6b4527',
          900: '#412b18'
        },
        gold: {
          50: '#fffaf6',
          100: '#fff2e6',
          200: '#ffe1c6',
          300: '#ffd0a3',
          400: '#ffc07a',
          500: '#ffb34a',
          600: '#cc8f36',
          700: '#9a6728',
          800: '#6d441d',
          900: '#432a13'
        },
        rose: {
          50: '#fff7f8',
          100: '#fff0f2',
          200: '#ffdce4',
          300: '#ffc2d0',
          400: '#ffa6b6',
          500: '#ff86a0',
          600: '#d8667f',
          700: '#a6425d',
          800: '#7a2e42',
          900: '#4b1b28'
        }
      },
      boxShadow: {
        glow: '0 24px 80px rgba(110, 135, 64, 0.18)'
      },
      backgroundImage: {
        'venue-gradient': 'radial-gradient(circle at top, rgba(255,255,255,0.92), rgba(237,242,227,0.96) 38%, rgba(215,224,192,0.72) 100%)'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        }
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 2.6s linear infinite'
      }
    }
  },
  plugins: []
};

export default config;
