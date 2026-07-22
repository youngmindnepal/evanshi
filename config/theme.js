// config/theme.js
export const theme = {
  colors: {
    primary: {
      DEFAULT: '#1A3B7A', // Deep navy blue
      light: '#2A5B9A',
      dark: '#0F2B5A',
      50: '#E8EEF8',
      100: '#C5D6ED',
      200: '#A2BDE2',
      300: '#7FA5D7',
      400: '#5C8CCC',
      500: '#1A3B7A',
      600: '#153062',
      700: '#10254A',
      800: '#0B1A32',
      900: '#060F1A',
    },
    gold: {
      DEFAULT: '#D4A843',
      light: '#E8C96A',
      dark: '#B8923A',
      50: '#FBF5E6',
      100: '#F4E5C0',
      200: '#EDD59A',
      300: '#E6C574',
      400: '#DFB54E',
      500: '#D4A843',
      600: '#B8923A',
      700: '#9C7C31',
      800: '#806628',
      900: '#64501F',
    },
    accent: {
      cyan: '#06B6D4',
      emerald: '#10B981',
      violet: '#8B5CF6',
      rose: '#F43F5E',
      amber: '#F59E0B',
    },
    neutral: {
      50: '#F8FAFC',
      100: '#F1F5F9',
      200: '#E2E8F0',
      300: '#CBD5E1',
      400: '#94A3B8',
      500: '#64748B',
      600: '#475569',
      700: '#334155',
      800: '#1E293B',
      900: '#0F172A',
      950: '#020617',
    },
    white: '#FFFFFF',
    black: '#000000',
    transparent: 'transparent',
  },
  fonts: {
    display: {
      family: 'Inter, system-ui, -apple-system, sans-serif',
      weights: {
        light: 300,
        regular: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
        black: 900,
      },
    },
    body: {
      family: 'Inter, system-ui, -apple-system, sans-serif',
      weights: {
        light: 300,
        regular: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
      },
    },
  },
  fontSize: {
    xs: '0.75rem', // 12px
    sm: '0.875rem', // 14px
    base: '1rem', // 16px
    lg: '1.125rem', // 18px
    xl: '1.25rem', // 20px
    '2xl': '1.5rem', // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem', // 36px
    '5xl': '3rem', // 48px
    '6xl': '3.75rem', // 60px
    '7xl': '4.5rem', // 72px
    '8xl': '6rem', // 96px
    '9xl': '8rem', // 128px
  },
  spacing: {
    0: '0',
    1: '0.25rem',
    2: '0.5rem',
    3: '0.75rem',
    4: '1rem',
    5: '1.25rem',
    6: '1.5rem',
    8: '2rem',
    10: '2.5rem',
    12: '3rem',
    16: '4rem',
    20: '5rem',
    24: '6rem',
    32: '8rem',
    40: '10rem',
    48: '12rem',
    56: '14rem',
    64: '16rem',
  },
  borderRadius: {
    none: '0',
    sm: '0.25rem',
    DEFAULT: '0.5rem',
    md: '0.75rem',
    lg: '1rem',
    xl: '1.5rem',
    '2xl': '2rem',
    '3xl': '2.5rem',
    full: '9999px',
  },
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    DEFAULT:
      '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    gold: '0 10px 40px -10px rgba(212, 168, 67, 0.4)',
    'gold-lg': '0 20px 60px -15px rgba(212, 168, 67, 0.3)',
    inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)',
  },
  gradients: {
    gold: 'linear-gradient(135deg, #D4A843, #E8C96A, #D4A843)',
    'gold-dark': 'linear-gradient(135deg, #B8923A, #D4A843, #B8923A)',
    primary: 'linear-gradient(135deg, #1A3B7A, #2A5B9A, #1A3B7A)',
    'primary-gold': 'linear-gradient(135deg, #1A3B7A, #D4A843)',
    dark: 'linear-gradient(135deg, #0F172A, #1E293B, #0F172A)',
    accent: 'linear-gradient(135deg, #8B5CF6, #06B6D4, #10B981)',
  },
};
