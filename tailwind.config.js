/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#102A43',
          blue: '#2563EB',
          orange: '#F97316',
        },
        light: {
          bg: '#FFFFFF',
          surface: '#F4F6F8',
        },
        dark: {
          bg: '#0B1220',
          surface: '#142238',
          navy: '#0B1220',
          deep: '#102A43',
          card: '#142238',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans Ethiopic', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        hero: ['52px', { lineHeight: '1.15', fontWeight: '700' }],
      },
      boxShadow: {
        card: '0 4px 16px rgba(16,42,67,0.06)',
        elevated: '0 12px 32px rgba(16,42,67,0.12)',
        'card-dark': '0 4px 20px rgba(0,0,0,0.28)',
        'elevated-dark': '0 14px 36px rgba(0,0,0,0.42)',
        'glow-blue': '0 0 36px rgba(37,99,235,0.28)',
        'glow-orange': '0 0 32px rgba(249,115,22,0.22)',
      },
      borderRadius: {
        card: '14px',
        banner: '18px',
      },
    },
  },
  plugins: [],
}
