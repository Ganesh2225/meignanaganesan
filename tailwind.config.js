/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', 'Segoe UI', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans Variable"', '"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: {
          DEFAULT: '#090D19',
          surface: '#0F1629',
          elevated: '#141D35',
        },
        brand: {
          indigo: '#6366F1',
          indigoStrong: '#4F46E5',
          indigoLight: '#818CF8',
          violet: '#A78BFA',
          cyan: '#22D3EE',
        },
        ink: {
          primary: '#F8FAFC',
          secondary: '#CBD5E1',
          muted: '#94A3B8',
        },
      },
      maxWidth: {
        shell: '76rem',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(2, 6, 23, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.06)',
        glow: '0 0 0 1px rgba(99, 102, 241, 0.28), 0 16px 40px rgba(99, 102, 241, 0.18)',
      },
    },
  },
  plugins: [],
}
