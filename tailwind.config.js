/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        raven: {
          blue: '#2C7BE5',
          blueDark: '#1A5FD0',
          blueSoft: '#EEF4FF',
          mint: '#00C9A7',
          mintDark: '#00B395',
          mintSoft: '#E3FBF5',
          navy: '#0E1F3D',
          navyCard: '#152A4E',
          navyInput: '#1A335C',
          ink: '#232E3C',
          slate: '#5E6E82',
          muted: '#8DA2B5',
          surface: '#F7FAFF',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        raven: '0 20px 50px -15px rgba(35, 46, 60, 0.08)',
        'raven-lg': '0 30px 75px -20px rgba(35, 46, 60, 0.14)',
        'raven-card': '0 12px 35px -10px rgba(44, 123, 229, 0.18)',
      },
    },
  },
  plugins: [],
}
