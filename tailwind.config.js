import { fontFamily } from 'tailwindcss/defaultTheme';

const config = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', ...fontFamily.sans],
      },
      colors: {
        // Navy Blue Palette
        navy: {
          50: '#E6E8EC', // Light
          100: '#DADDE2', // Light :hover
          200: '#B2B9C3', // Light :active
          300: '#061C3E', // Normal
          400: '#051938', // Normal :hover
          500: '#051632', // Normal :active
          600: '#05152F', // Dark
          700: '#041125', // Dark :hover
          800: '#030D1C', // Dark :active
          900: '#020A16', // Darker
        },
        // Blue Palette
        blue: {
          50: '#EDF1FE', // Light
          100: '#E4EAFE', // Light :hover
          200: '#C7D3FD', // Light :active
          300: '#4B71F7', // Normal
          400: '#4466DE', // Normal :hover
          500: '#3C5AC6', // Normal :active
          600: '#3855B9', // Dark
          700: '#2D4494', // Dark :hover
          800: '#22336F', // Dark :active
          900: '#1A2856', // Darker
        },
        // Orange Palette
        orange: {
          50: '#FFF7E6', // Light
          100: '#FFF2D9', // Light :hover
          200: '#FFE5B0', // Light :active
          300: '#FFAA00', // Normal
          400: '#E69900', // Normal :hover
          500: '#CC8800', // Normal :active
          600: '#BF8000', // Dark
          700: '#996600', // Dark :hover
          800: '#734C00', // Dark :active
          900: '#593B00', // Darker
        },
        // Gray Palette
        gray: {
          50: '#FEFEFE', // Light
          100: '#FEFEFE', // Light :hover
          200: '#FCFCFD', // Light :active
          300: '#F5F6F7', // Normal
          400: '#DDDDDE', // Normal :hover
          500: '#C4C5C6', // Normal :active
          600: '#B8B9B9', // Dark
          700: '#939494', // Dark :hover
          800: '#6E6F6F', // Dark :active
          900: '#565656', // Darker
        },
        // Additional colors from your design
        primary: {
          50: '#E6E8EC',
          100: '#DADDE2',
          200: '#B2B9C3',
          300: '#061C3E',
          400: '#051938',
          500: '#051632',
          600: '#05152F',
          700: '#041125',
          800: '#030D1C',
          900: '#020A16',
        },
        secondary: {
          50: '#EDF1FE',
          100: '#E4EAFE',
          200: '#C7D3FD',
          300: '#4B71F7',
          400: '#4466DE',
          500: '#3C5AC6',
          600: '#3855B9',
          700: '#2D4494',
          800: '#22336F',
          900: '#1A2856',
        },
        accent: {
          50: '#FFF7E6',
          100: '#FFF2D9',
          200: '#FFE5B0',
          300: '#FFAA00',
          400: '#E69900',
          500: '#CC8800',
          600: '#BF8000',
          700: '#996600',
          800: '#734C00',
          900: '#593B00',
        },
        neutral: {
          50: '#FEFEFE',
          100: '#FEFEFE',
          200: '#FCFCFD',
          300: '#F5F6F7',
          400: '#DDDDDE',
          500: '#C4C5C6',
          600: '#B8B9B9',
          700: '#939494',
          800: '#6E6F6F',
          900: '#565656',
        },
        // Background gradient colors
        gradient: {
          start: '#061C3E',
          end: '#C5DCFF',
        },
        // Semantic Token System - Primary Colors
        'primary-darker': 'var(--blue-700)',
        'primary-dark': 'var(--blue-800)',
        'primary-base': 'var(--blue-500)',
        'primary-alpha-16': 'var(--blue-50)',
        'primary-alpha-10': 'var(--blue-50)',
      },
      backgroundImage: {
        'gradient-primary':
          'linear-gradient(107.25deg, #061C3E 0.6%, #C5DCFF 97.11%)',
      },
    },
  },
  plugins: [],
};

export default config;
