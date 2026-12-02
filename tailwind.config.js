/** @type {import('tailwindcss').Config} */
// Cores e raios vêm de variáveis CSS (src/index.css), assim o visual inteiro troca só mudando as variáveis.
const c = (name) => `rgb(var(--c-${name}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-body)'],
        display: ['var(--font-display)'],
        mono: ['var(--font-mono)'],
      },
      colors: {
        night: c('night'),
        deep: c('deep'),
        deep2: c('deep2'),
        line: c('line'),
        edge: c('edge'),
        text: c('text'),
        soft: c('soft'),
        muted: c('muted'),
        signal: c('signal'),
        spark: c('spark'),
        mint: c('mint'),
        ink: c('ink'),
        paper: c('paper'),
        ipe: c('ipe'),
      },
      borderRadius: {
        xl: 'var(--r-xl)',
        '2xl': 'var(--r-2xl)',
        '3xl': 'var(--r-3xl)',
        full: 'var(--r-full)',
      },
    },
  },
  plugins: [],
}
