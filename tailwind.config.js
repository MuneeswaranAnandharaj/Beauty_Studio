/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF7F2',
        sandalwood: '#F2EAE1',
        espresso: '#241E1B',
        taupe: '#6B5E57',
        sindoor: '#A85548',
        'sindoor-hover': '#8F4438',
        templegold: '#C5A059',
        'templegold-deep': '#8B6B2E',
        hairline: '#E5D9C8',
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
        editorial: '0 22px 50px -20px rgba(36, 30, 27, 0.12)',
        card: '0 10px 30px -12px rgba(36, 30, 27, 0.08)',
      },
    },
  },
  plugins: [],
};
