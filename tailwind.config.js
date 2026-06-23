export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          950: '#05050b',
          900: '#09090f',
        },
      },
      boxShadow: {
        glow: '0 24px 90px rgba(124, 58, 237, 0.24)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
}
