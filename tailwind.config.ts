import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: '#2A6FDB',
        'accent-dark': '#1A50A8',
        'native-green': '#1A7A5E',
        'pkg-purple': '#6B4FBF',
        amber: { DEFAULT: '#C07820' },
        bg: '#EEF1F5',
        surface: '#F6F8FB',
        'surface-2': '#E8ECF2',
        'text-primary': '#0A1828',
        'text-2': '#4A5668',
        'text-3': '#8A96A8',
      },
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
        mono: ['Montserrat', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '10px',
        sm: '7px',
      },
    },
  },
  plugins: [],
} satisfies Config
