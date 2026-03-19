/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        generalsans: ['General Sans', 'sans-serif'],
      },
      colors: {
        black: {
          DEFAULT: '#020617',
          100: '#020617',
          200: '#0f172a',
          300: '#1e293b',
          500: '#334155',
          600: '#475569',
        },
        white: {
          DEFAULT: '#FFFFFF',
          800: '#f1f5f9',
          700: '#e2e8f0',
          600: '#94a3b8',
          500: '#64748b',
        },
      },
      backgroundImage: {
        terminal: "url('/assets/terminal.png')",
      },
    },
  },
  plugins: [],
};