import type { Config } from 'tailwindcss'
import { typography, spacing, borderRadius, shadows, componentTokens } from './styles/design-tokens'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Typography
      fontFamily: {
        sans: [typography.fontFamily.sans],
        arabic: [typography.fontFamily.arabic],
        mono: [typography.fontFamily.mono],
      },
      fontSize: typography.fontSize,
      fontWeight: typography.fontWeight,
      lineHeight: typography.lineHeight,
      
      // Spacing - extend Tailwind's default scale
      spacing: {
        ...spacing,
        // Ensure standard Tailwind spacing is preserved
        '0': '0px',
        '1': '0.25rem',
        '2': '0.5rem',
        '3': '0.75rem',
        '4': '1rem',
        '5': '1.25rem',
        '6': '1.5rem',
        '8': '2rem',
        '10': '2.5rem',
        '12': '3rem',
        '16': '4rem',
        '20': '5rem',
        '24': '6rem',
        '32': '8rem',
        '40': '10rem',
        '48': '12rem',
        '64': '16rem',
      },
      
      // Border Radius
      borderRadius: {
        ...borderRadius,
        'sm': '0.125rem',
        'md': '0.375rem',
        'lg': '0.5rem',
        'xl': '0.75rem',
        '2xl': '1rem',
        'full': '9999px',
      },
      
      // Box Shadow - Enhanced with CSS variables
      boxShadow: {
        'xs': 'var(--shadow-xs)',
        'sm': 'var(--shadow-sm)',
        'md': 'var(--shadow-md)',
        'lg': 'var(--shadow-lg)',
        'xl': 'var(--shadow-xl)',
        '2xl': 'var(--shadow-2xl)',
        'inner': 'var(--shadow-inner)',
        // Colored gold shadows
        'gold-sm': 'var(--shadow-gold-sm)',
        'gold-md': 'var(--shadow-gold-md)',
        'gold-lg': 'var(--shadow-gold-lg)',
        'gold-xl': 'var(--shadow-gold-xl)',
      },
      
      // Colors are handled via CSS variables in globals.css
      // This ensures consistency with the design tokens
      
      // Animation
      transitionDuration: {
        '150': '150ms',
        '200': '200ms',
        '300': '300ms',
      },
      keyframes: {
        shimmer: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'fade-in-up': {
          'from': {
            opacity: '0',
            transform: 'translateY(20px)',
          },
          'to': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
      },
      animation: {
        shimmer: 'shimmer 3s ease infinite',
        'gradient-shift': 'gradient-shift 3s ease infinite',
        'fade-in-up': 'fade-in-up 0.6s ease-out',
      },
      
      // Custom utilities for component tokens
      minHeight: {
        'section': 'calc(100vh - 10rem)',
      },
    },
  },
  plugins: [],
}

export default config

