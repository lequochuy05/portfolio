/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        generalsans: ['General Sans', 'Inter', 'sans-serif'],
      },
      colors: {
        black: {
          DEFAULT: '#020617',
          100: '#020617',
          200: '#0f172a',
          300: '#1e293b',
          400: '#273449',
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
      boxShadow: {
        glow: '0 0 60px rgba(56, 189, 248, 0.18)',
        card: '0 24px 80px rgba(2, 6, 23, 0.45)',
      },
      backgroundImage: {
        'hero-grid':
          'linear-gradient(rgba(148, 163, 184, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.08) 1px, transparent 1px)',
        'radial-soft': 'radial-gradient(circle at center, rgba(56, 189, 248, 0.14), transparent 58%)',
      },
    },
  },
  plugins: [],
};
