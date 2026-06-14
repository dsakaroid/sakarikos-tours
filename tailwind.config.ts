import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#050505',
          light: '#0C0C0C',
          card: '#111111',
          border: '#1C1C1C',
        },
        accent: {
          DEFAULT: '#FFFFFF',
          dim: '#E0E0E0',
          muted: '#999999',
        },
        muted: {
          DEFAULT: '#888888',
          dark: '#555555',
        },
      },
      fontFamily: {
        serif: ['var(--font-heading)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
