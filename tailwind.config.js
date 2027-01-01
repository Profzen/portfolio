/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#FE4300',
          hover: '#E03B00',
          soft: '#FFF1EC',
        },
        ink: {
          DEFAULT: '#111111',
          muted: '#666666',
          subtle: '#8A8A8A',
        },
        surface: {
          DEFAULT: '#F5F5F5',
          dark: '#111114',
          card: '#1A1A1F',
        },
      },
      fontFamily: {
        sans: ['"Bricolage Grotesque"', '"Inter"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 24px 60px -20px rgba(17, 17, 17, 0.12)',
        'editorial-lg': '0 32px 80px -20px rgba(17, 17, 17, 0.18)',
      },
    },
  },
  plugins: [],
}
