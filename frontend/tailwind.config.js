/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Restored previous BloodConnect dark navy + crimson red palette
        teal: {
          DEFAULT: '#EF233C', // primary crimson accent
          dark: '#D90429',    // deeper crimson hover
          light: '#2E1622',   // soft crimson tint on dark
          soft: '#1B1826',    // subtle active surface tint
        },
        charcoal: {
          DEFAULT: '#E8F0F8', // crisp light text
          muted: '#B5C4D4',   // secondary text
          subtle: '#8497AD',  // muted metadata text
        },
        coral: {
          DEFAULT: '#F4663B', // SOS & urgent coral (stands out cleanly)
          dark: '#D94D24',
          light: '#2E1B1A',
        },
        amber: {
          DEFAULT: '#F5B041', // Open status / highlights
          dark: '#D9931E',
          light: '#2A2215',
        },
        canvas: '#07111F',      // original darkBg
        surface: '#111A29',     // original darkSurface
        borderSoft: '#222E44',  // original darkGray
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
        card: '0 6px 24px rgba(2, 8, 23, 0.35)',
        cardHover: '0 10px 30px rgba(2, 8, 23, 0.5)',
        sos: '0 8px 24px rgba(244, 102, 59, 0.42)',
        tabbar: '0 -6px 20px rgba(2, 8, 23, 0.48)',
        glass: '0 18px 60px rgba(2, 8, 23, 0.36)',
        premium: '0 28px 70px rgba(2, 8, 23, 0.42)',
      },
    },
  },
  plugins: [],
};
