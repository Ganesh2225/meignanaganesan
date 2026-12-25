/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Figtree', 'Segoe UI', 'sans-serif'],
        display: ['Fraunces', 'Iowan Old Style', 'Palatino', 'serif'],
      },
      colors: {
        ink: {
          DEFAULT: 'rgb(var(--color-ink) / <alpha-value>)',
          soft: 'rgb(var(--color-ink-soft) / <alpha-value>)',
        },
        hero: 'rgb(var(--color-hero) / <alpha-value>)',
        paper: {
          DEFAULT: 'rgb(var(--color-paper) / <alpha-value>)',
          card: 'rgb(var(--color-paper-card) / <alpha-value>)',
          deep: 'rgb(var(--color-paper-deep) / <alpha-value>)',
        },
        spruce: {
          DEFAULT: 'rgb(var(--color-spruce) / <alpha-value>)',
          dark: 'rgb(var(--color-spruce-dark) / <alpha-value>)',
          soft: 'rgb(var(--color-spruce-soft) / <alpha-value>)',
        },
        brass: {
          light: '#f6e7d0',
        },
        muted: 'rgb(var(--color-muted) / <alpha-value>)',
        line: 'rgb(var(--color-line) / <alpha-value>)',
        error: 'rgb(var(--color-error) / <alpha-value>)',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
      },
      maxWidth: {
        shell: '72rem',
      },
    },
  },
  plugins: [],
}
