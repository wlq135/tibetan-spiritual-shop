import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        earth: {
          50: '#f9f7f4',
          100: '#efebe4',
          200: '#ddd4c5',
          300: '#c4b69f',
          400: '#a89478',
          500: '#8b7355',
          600: '#6d5a43',
          700: '#524634',
          800: '#3a3127',
          900: '#231e18',
        },
        tibetan: {
          red: '#8B1E3F',
          gold: '#C9A227',
          teal: '#2D6E7E',
          dark: '#1C1917',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', 'serif'],
        sans: ['system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
