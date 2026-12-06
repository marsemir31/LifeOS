/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        base: '#121215',     // графитовый фон
        surface: '#1a1a1f',  // карточки
        raised: '#23232a',   // поднятые элементы
        line: 'rgba(255,255,255,0.07)',
        accent: { DEFAULT: '#8b5cf6', soft: '#a78bfa', deep: '#6d28d9' },
      },
      fontFamily: { sans: ['Manrope', 'system-ui', 'sans-serif'] },
      boxShadow: { glow: '0 0 0 1px rgba(139,92,246,.35), 0 8px 32px -8px rgba(139,92,246,.45)' },
    },
  },
  plugins: [],
}
