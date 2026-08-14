import typography from '@tailwindcss/typography'

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0A0D13',
          50: '#F5F6F8',
          900: '#0A0D13',
        },
        surface: {
          DEFAULT: '#12161F',
          raised: '#161B26',
          glass: 'rgba(18, 22, 31, 0.72)',
        },
        border: {
          DEFAULT: '#22273353',
          soft: 'rgba(255,255,255,0.07)',
          strong: '#2B3140',
        },
        ink2: {
          primary: '#EDEFF4',
          secondary: '#9099AD',
          tertiary: '#5C6479',
        },
        brass: {
          DEFAULT: '#C9A227',
          soft: 'rgba(201, 162, 39, 0.14)',
          bright: '#E4C158',
        },
        signal: {
          blue: '#5B8DEF',
          green: '#34D399',
          amber: '#F5B84C',
          red: '#F2685C',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        glass: '0 1px 0 0 rgba(255,255,255,0.05) inset, 0 20px 40px -20px rgba(0,0,0,0.6)',
        glow: '0 0 0 1px rgba(201,162,39,0.25), 0 0 24px rgba(201,162,39,0.18)',
      },
      backgroundImage: {
        'grain': "radial-gradient(circle at 20% 20%, rgba(91,141,239,0.06), transparent 40%), radial-gradient(circle at 80% 0%, rgba(201,162,39,0.08), transparent 35%)",
      },
      keyframes: {
        chase: {
          '0%': { transform: 'translateX(-10%)', opacity: '0.4' },
          '50%': { transform: 'translateX(50%)', opacity: '1' },
          '100%': { transform: 'translateX(110%)', opacity: '0.4' },
        },
        pulseRing: {
          '0%': { boxShadow: '0 0 0 0 rgba(201,162,39,0.45)' },
          '70%': { boxShadow: '0 0 0 10px rgba(201,162,39,0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(201,162,39,0)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        chase: 'chase 1.8s ease-in-out infinite',
        pulseRing: 'pulseRing 2s ease-out infinite',
        fadeUp: 'fadeUp 0.4s ease-out',
        shimmer: 'shimmer 2.2s linear infinite',
      },
    },
  },
  plugins: [typography],
}
