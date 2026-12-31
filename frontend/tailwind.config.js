/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Every Drop Counts design tokens
        teal: {
          DEFAULT: '#0F8B8D',
          dark: '#0B6B6D',
          light: '#E6F4F4',
          soft: '#F0F9F9',
        },
        charcoal: {
          DEFAULT: '#16222A',
          muted: '#4A5B66',
          subtle: '#6E7F89',
        },
        coral: {
          DEFAULT: '#F4663B',
          dark: '#D94D24',
          light: '#FFF1EC',
        },
        amber: {
          DEFAULT: '#F5B041',
          dark: '#C98A1C',
          light: '#FEF6E7',
        },
        canvas: '#F6F8F8',
        surface: '#FFFFFF',
        borderSoft: '#DCE4E6',
        // Legacy Dashboard compatibility tokens
        primary: 'rgb(var(--rgb-primary) / <alpha-value>)',
        secondary: 'rgb(var(--rgb-secondary) / <alpha-value>)',
        darkBg: 'rgb(var(--rgb-dark-bg) / <alpha-value>)',
        darkSurface: 'rgb(var(--rgb-dark-surface) / <alpha-value>)',
        darkGray: 'rgb(var(--rgb-dark-gray) / <alpha-value>)',
        lightGray: 'rgb(var(--rgb-light-gray) / <alpha-value>)',
        white: 'rgb(var(--rgb-white) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        body: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        card: '12px',
        control: '10px',
      },
      boxShadow: {
        card: '0 2px 10px rgba(22, 34, 42, 0.06)',
        cardHover: '0 6px 20px rgba(22, 34, 42, 0.1)',
        sos: '0 8px 22px rgba(244, 102, 59, 0.35)',
        tabbar: '0 -4px 16px rgba(22, 34, 42, 0.08)',
        glass: '0 18px 60px rgba(2, 8, 23, 0.36)',
        premium: '0 28px 70px rgba(2, 8, 23, 0.42)',
      },
    },
  },
  plugins: [],
};
