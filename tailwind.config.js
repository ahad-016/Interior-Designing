export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#F7F2EA',
        primary: '#1C1C1C',
        gold: '#B88A44',
        charcoal: '#111111',
        muted: '#6F6A64',
        taupe: '#A38C79'
      },
      boxShadow: {
        premium: '0 35px 80px rgba(28, 28, 28, 0.12)',
        soft: '0 18px 40px rgba(28, 28, 28, 0.08)'
      },
      fontFamily: {
        serif: ['DM Serif Display', 'serif'],
        sans: ['Inter', 'sans-serif']
      }
    }
  },
  plugins: [],
}
