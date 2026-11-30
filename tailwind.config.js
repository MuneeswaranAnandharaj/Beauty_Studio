/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        nocturne: '#0E0B0A',
        velvet: '#171210',
        atelier: '#211A17',
        ivory: '#F5EFE6',
        sandstone: '#BFB2A3',
        sindoor: '#A85548',
        'sindoor-hover': '#94473B',
        'sindoor-glow': '#E07F6E',
        templegold: '#D4AF6A',
        hairline: '#312723',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        atelier: '0.18em',
        editorial: '0.02em',
      },
      boxShadow: {
        editorial: '0 24px 60px -20px rgba(0, 0, 0, 0.72)',
        card: '0 14px 36px -14px rgba(0, 0, 0, 0.55)',
      },
    },
  },
  plugins: [],
};
