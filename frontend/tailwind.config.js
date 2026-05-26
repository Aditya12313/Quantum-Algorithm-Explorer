/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#040816',
          900: '#07111f',
          850: '#0b182d',
        },
        neon: {
          cyan: '#67e8f9',
          violet: '#c084fc',
          mint: '#6ee7b7',
          blue: '#60a5fa',
        },
      },
      boxShadow: {
        glass: '0 20px 80px rgba(3, 7, 18, 0.45)',
        glow: '0 0 0 1px rgba(103, 232, 249, 0.15), 0 24px 60px rgba(96, 165, 250, 0.18)',
      },
      backgroundImage: {
        'quantum-grid': 'radial-gradient(circle at 1px 1px, rgba(103,232,249,0.16) 1px, transparent 0)',
        'hero-radial': 'radial-gradient(circle at top, rgba(103,232,249,0.18), transparent 35%), radial-gradient(circle at 85% 20%, rgba(192,132,252,0.18), transparent 25%), linear-gradient(135deg, rgba(7,17,31,1) 0%, rgba(4,8,22,1) 100%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) scale(1)' },
          '50%': { transform: 'translateY(-16px) scale(1.02)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        drift: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
        pulseGlow: 'pulseGlow 3.5s ease-in-out infinite',
        drift: 'drift 14s ease infinite',
      },
    },
  },
  plugins: [],
};