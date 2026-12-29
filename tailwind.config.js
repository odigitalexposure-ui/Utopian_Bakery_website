/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      spacing: {
        4.5: '1.125rem',
      },
      backdropBlur: {
        xs: '2px',
      },
      opacity: {
        6: '0.06',
        8: '0.08',
        12: '0.12',
        18: '0.18',
        35: '0.35',
        42: '0.42',
        45: '0.45',
        55: '0.55',
        65: '0.65',
        72: '0.72',
        78: '0.78',
        82: '0.82',
        88: '0.88',
        92: '0.92',
        94: '0.94',
        96: '0.96',
      },
    },
  },
  plugins: [],
};
