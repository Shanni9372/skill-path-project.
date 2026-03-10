/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#020408',
        abyss: '#060c14',
        deep: '#0a1320',
        surface: '#0f1c2e',
        raised: '#142236',
        teal: { DEFAULT: '#0ef6cc', dim: '#0bc4a3' },
        amber: { DEFAULT: '#f9a825', dim: '#c67c00' },
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['Outfit', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        float: 'floatY 5s ease-in-out infinite',
        'spin-slow': 'spinSlow 20s linear infinite',
        shimmer: 'shimmerAnim 1.6s ease infinite',
      },
      keyframes: {
        floatY: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-14px)' },
        },
        spinSlow: {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(360deg)' },
        },
        shimmerAnim: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
