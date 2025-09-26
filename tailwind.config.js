import { fontFamily } from 'tailwindcss/defaultTheme';

const config = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  safelist: [
    // Primary colors
    'bg-primary-darker',
    'bg-primary-dark',
    'bg-primary-base',
    'bg-primary-alpha-16',
    'bg-primary-alpha-10',
    'text-primary-darker',
    'text-primary-dark',
    'text-primary-base',
    'text-primary-alpha-16',
    'text-primary-alpha-10',
    // Secondary colors
    'bg-secondary-darker',
    'bg-secondary-dark',
    'bg-secondary-base',
    'bg-secondary-alpha-16',
    'bg-secondary-alpha-10',
    'text-secondary-darker',
    'text-secondary-dark',
    'text-secondary-base',
    'text-secondary-alpha-16',
    'text-secondary-alpha-10',
    // Background colors
    'bg-bg-strong-950',
    'bg-bg-surface-800',
    'bg-bg-sub-300',
    'bg-bg-soft-200',
    'bg-bg-weak-50',
    'bg-bg-white-0',
    'text-bg-strong-950',
    'text-bg-surface-800',
    'text-bg-sub-300',
    'text-bg-soft-200',
    'text-bg-weak-50',
    'text-bg-white-0',
    // Text colors
    'text-text-strong-950',
    'text-text-sub-600',
    'text-text-soft-400',
    'text-text-disabled-300',
    'text-text-white-0',
    // State colors
    'bg-information-dark',
    'bg-information-base',
    'bg-information-light',
    'bg-information-lighter',
    'text-information-dark',
    'text-information-base',
    'text-information-light',
    'text-information-lighter',
    'bg-warning-dark',
    'bg-warning-base',
    'bg-warning-light',
    'bg-warning-lighter',
    'text-warning-dark',
    'text-warning-base',
    'text-warning-light',
    'text-warning-lighter',
    'bg-error-dark',
    'bg-error-base',
    'bg-error-light',
    'bg-error-lighter',
    'text-error-dark',
    'text-error-base',
    'text-error-light',
    'text-error-lighter',
    'bg-success-dark',
    'bg-success-base',
    'bg-success-light',
    'bg-success-lighter',
    'text-success-dark',
    'text-success-base',
    'text-success-light',
    'text-success-lighter',
    // Shadow system
    'shadow-2xs',
    'shadow-xs',
    'shadow-sm',
    'shadow-md',
    'shadow-lg',
    'shadow-xl',
    'shadow-2xl',
    // Typography system
    'text-xs',
    'text-sm',
    'text-base',
    'text-lg',
    'text-xl',
    'text-2xl',
    'text-3xl',
    'text-4xl',
    'text-5xl',
    'text-6xl',
    'text-7xl',
    'text-8xl',
    'text-9xl',
    // Border radius system
    'rounded-none',
    'rounded-xs',
    'rounded-sm',
    'rounded-md',
    'rounded-lg',
    'rounded-xl',
    'rounded-2xl',
    'rounded-3xl',
    'rounded-4xl',
    'rounded-full',
  ],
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
        // Red Palette (for Error states)
        red: {
          50: '#FEF2F2',
          100: '#FEE2E2',
          200: '#FECACA',
          300: '#FCA5A5',
          400: '#F87171',
          500: '#EF4444',
          600: '#DC2626',
          700: '#B91C1C',
          800: '#991B1B',
          900: '#7F1D1D',
          950: '#450A0A',
        },
        // Green Palette (for Success states)
        green: {
          50: '#F0FDF4',
          100: '#DCFCE7',
          200: '#BBF7D0',
          300: '#86EFAC',
          400: '#4ADE80',
          500: '#22C55E',
          600: '#16A34A',
          700: '#15803D',
          800: '#166534',
          900: '#14532D',
          950: '#052E16',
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
          950: '#000000',
        },
        // White color
        white: '#FFFFFF',
        // Background gradient colors
        gradient: {
          start: '#061C3E',
          end: '#C5DCFF',
        },

        // Map custom colors to standard Tailwind names for shadcn/ui compatibility
        primary: {
          DEFAULT: 'var(--blue-500)', // #3c5ac6 - Blue for primary
          foreground: 'var(--white)',
        },
        secondary: {
          DEFAULT: 'var(--navy-500)', // #051632 - Navy for secondary
          foreground: 'var(--white)',
        },
        destructive: {
          DEFAULT: 'var(--red-500)', // #ef4444
          foreground: 'var(--white)',
        },
        muted: {
          DEFAULT: 'var(--neutral-200)', // #fcfcfd
          foreground: 'var(--neutral-600)', // #b8b9b9
        },
        accent: {
          DEFAULT: 'var(--orange-300)', // #ffaa00
          foreground: 'var(--white)',
        },
        popover: {
          DEFAULT: 'var(--white)',
          foreground: 'var(--neutral-950)', // #000000
        },
        card: {
          DEFAULT: 'var(--white)',
          foreground: 'var(--neutral-950)', // #000000
        },
        border: 'var(--neutral-300)', // #f5f6f7
        input: 'var(--neutral-300)', // #f5f6f7
        ring: 'var(--blue-500)', // #3c5ac6
        background: 'var(--white)',
        foreground: 'var(--neutral-950)', // #000000

        // Semantic Token System - Primary Colors (Blue)
        'primary-darker': 'var(--blue-700)',
        'primary-dark': 'var(--blue-600)',
        'primary-base': 'var(--blue-500)',
        'primary-alpha-16': 'var(--blue-200)',
        'primary-alpha-10': 'var(--blue-50)',

        // Secondary Color Tokens (Navy Blue)
        'secondary-darker': 'var(--navy-900)',
        'secondary-dark': 'var(--navy-800)',
        'secondary-base': 'var(--navy-500)',
        'secondary-alpha-16': 'var(--navy-200)',
        'secondary-alpha-10': 'var(--navy-50)',

        // Background Color Tokens
        'bg-strong-950': 'var(--neutral-950)',
        'bg-surface-800': 'var(--neutral-800)',
        'bg-sub-300': 'var(--neutral-300)',
        'bg-soft-200': 'var(--neutral-200)',
        'bg-weak-50': 'var(--neutral-50)',
        'bg-white-0': 'var(--white)',

        // Text Color Tokens
        'text-strong-950': 'var(--neutral-950)',
        'text-sub-600': 'var(--neutral-600)',
        'text-soft-400': 'var(--neutral-400)',
        'text-disabled-300': 'var(--neutral-300)',
        'text-white-0': 'var(--white)',

        // Static Color Tokens
        'static-black': 'var(--neutral-950)',
        'static-white': 'var(--white)',

        // Icon Color Tokens
        'icon-strong-950': 'var(--neutral-950)',
        'icon-sub-600': 'var(--neutral-600)',
        'icon-soft-400': 'var(--neutral-400)',
        'icon-disabled-300': 'var(--neutral-300)',
        'icon-white-0': 'var(--white)',

        // Stroke Color Tokens
        'stroke-strong-950': 'var(--neutral-950)',
        'stroke-sub-300': 'var(--neutral-300)',
        'stroke-soft-200': 'var(--neutral-200)',
        'stroke-white-0': 'var(--white)',

        // State Color Tokens - Information
        'information-dark': 'var(--blue-950)',
        'information-base': 'var(--blue-500)',
        'information-light': 'var(--blue-200)',
        'information-lighter': 'var(--blue-50)',

        // State Color Tokens - Warning
        'warning-dark': 'var(--orange-950)',
        'warning-base': 'var(--orange-500)',
        'warning-light': 'var(--orange-200)',
        'warning-lighter': 'var(--orange-50)',

        // State Color Tokens - Error
        'error-dark': 'var(--red-950)',
        'error-base': 'var(--red-500)',
        'error-light': 'var(--red-200)',
        'error-lighter': 'var(--red-50)',

        // State Color Tokens - Success
        'success-dark': 'var(--green-950)',
        'success-base': 'var(--green-500)',
        'success-light': 'var(--green-200)',
        'success-lighter': 'var(--green-50)',
      },
      backgroundImage: {
        'gradient-primary':
          'linear-gradient(107.25deg, #061C3E 0.6%, #C5DCFF 97.11%)',
      },
      // Spacing System
      spacing: {
        0: '0px',
        0.5: '2px',
        1: '4px',
        1.5: '6px',
        2: '8px',
        2.5: '10px',
        3: '12px',
        3.5: '14px',
        4: '16px',
        5: '20px',
        6: '24px',
        7: '28px',
        8: '32px',
        9: '36px',
        10: '40px',
        12: '48px',
        14: '56px',
        16: '64px',
        20: '80px',
        24: '96px',
        28: '112px',
        32: '128px',
        36: '144px',
        40: '160px',
        44: '176px',
        48: '192px',
        52: '208px',
        56: '224px',
        60: '240px',
        64: '256px',
        72: '288px',
        80: '320px',
        96: '384px',
      },
      // Shadow System
      boxShadow: {
        '2xs': 'var(--shadow-2xs)',
        xs: 'var(--shadow-xs)',
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
        xl: 'var(--shadow-xl)',
        '2xl': 'var(--shadow-2xl)',
      },
      // Border Radius System
      borderRadius: {
        none: 'var(--radius-none)',
        xs: 'var(--radius-xs)',
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        '2xl': 'var(--radius-2xl)',
        '3xl': 'var(--radius-3xl)',
        '4xl': 'var(--radius-4xl)',
        full: 'var(--radius-full)',
      },
      // Typography System
      fontSize: {
        xs: ['var(--text-xs)', { lineHeight: 'var(--text-xs--line-height)' }],
        sm: ['var(--text-sm)', { lineHeight: 'var(--text-sm--line-height)' }],
        base: [
          'var(--text-base)',
          { lineHeight: 'var(--text-base--line-height)' },
        ],
        lg: ['var(--text-lg)', { lineHeight: 'var(--text-lg--line-height)' }],
        xl: ['var(--text-xl)', { lineHeight: 'var(--text-xl--line-height)' }],
        '2xl': [
          'var(--text-2xl)',
          { lineHeight: 'var(--text-2xl--line-height)' },
        ],
        '3xl': [
          'var(--text-3xl)',
          { lineHeight: 'var(--text-3xl--line-height)' },
        ],
        '4xl': [
          'var(--text-4xl)',
          { lineHeight: 'var(--text-4xl--line-height)' },
        ],
        '5xl': [
          'var(--text-5xl)',
          { lineHeight: 'var(--text-5xl--line-height)' },
        ],
        '6xl': [
          'var(--text-6xl)',
          { lineHeight: 'var(--text-6xl--line-height)' },
        ],
        '7xl': [
          'var(--text-7xl)',
          { lineHeight: 'var(--text-7xl--line-height)' },
        ],
        '8xl': [
          'var(--text-8xl)',
          { lineHeight: 'var(--text-8xl--line-height)' },
        ],
        '9xl': [
          'var(--text-9xl)',
          { lineHeight: 'var(--text-9xl--line-height)' },
        ],
      },
    },
  },
  plugins: [],
};

export default config;
