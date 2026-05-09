/**
 * VibeChain Design System
 * Complete specification for colors, typography, spacing, and component rules
 */

export const designSystem = {
  // Color Palette
  colors: {
    primary: {
      pink: '#FF1493',
      purple: '#A855F7',
      violet: '#7C3AED',
      cyan: '#00D9FF',
    },
    neutral: {
      black: '#000000',
      dark: '#0A0A0A',
      darkGray: '#1A1A1A',
      mediumGray: '#333333',
      lightGray: '#666666',
      white: '#FFFFFF',
    },
    backgrounds: {
      primary: '#000000',
      secondary: '#0A0A0A',
      tertiary: '#1A1A1A',
    },
    text: {
      primary: '#FFFFFF',
      secondary: '#CCCCCC',
      tertiary: '#999999',
      muted: '#666666',
    },
  },

  // Typography
  typography: {
    fontFamily: 'Poppins, sans-serif',
    fontWeights: {
      thin: 300,
      light: 400,
      regular: 500,
      medium: 600,
      semibold: 700,
      bold: 800,
      extrabold: 900,
    },
    sizes: {
      xs: '0.75rem', // 12px
      sm: '0.875rem', // 14px
      base: '1rem', // 16px
      lg: '1.125rem', // 18px
      xl: '1.25rem', // 20px
      '2xl': '1.5rem', // 24px
      '3xl': '1.875rem', // 30px
      '4xl': '2.25rem', // 36px
      '5xl': '3rem', // 48px
    },
    lineHeights: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.7,
    },
  },

  // Spacing System (8px base)
  spacing: {
    xs: '0.5rem', // 4px
    sm: '0.75rem', // 6px
    md: '1rem', // 8px
    lg: '1.5rem', // 12px
    xl: '2rem', // 16px
    '2xl': '2.5rem', // 20px
    '3xl': '3rem', // 24px
    '4xl': '4rem', // 32px
    '5xl': '5rem', // 40px
    '6xl': '6rem', // 48px
  },

  // Border Radius
  borderRadius: {
    sm: '0.375rem', // 6px
    md: '0.5rem', // 8px
    lg: '0.75rem', // 12px
    xl: '1rem', // 16px
    '2xl': '1.5rem', // 24px
    '3xl': '2rem', // 32px
    full: '9999px',
  },

  // Shadows & Glows
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    glow: {
      pink: '0 0 20px rgba(255, 20, 147, 0.5)',
      purple: '0 0 20px rgba(168, 85, 247, 0.5)',
      violet: '0 0 20px rgba(124, 58, 237, 0.5)',
      cyan: '0 0 20px rgba(0, 217, 255, 0.5)',
    },
  },

  // Gradients
  gradients: {
    primary: 'linear-gradient(135deg, #FF1493 0%, #A855F7 50%, #7C3AED 100%)',
    secondary: 'linear-gradient(135deg, #A855F7 0%, #7C3AED 100%)',
    accent: 'linear-gradient(135deg, #FF1493 0%, #00D9FF 100%)',
    dark: 'linear-gradient(135deg, rgba(255, 20, 147, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%)',
  },

  // Animations
  animations: {
    durations: {
      fast: '150ms',
      base: '300ms',
      slow: '500ms',
      slower: '800ms',
    },
    easing: {
      easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
      easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
      easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
      spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    },
  },

  // Component Specifications
  components: {
    button: {
      padding: {
        sm: '0.5rem 1rem',
        md: '0.75rem 1.5rem',
        lg: '1rem 2rem',
      },
      borderRadius: '0.75rem',
      fontSize: '1rem',
      fontWeight: 600,
      transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
    },
    card: {
      borderRadius: '1.5rem',
      padding: '1.5rem',
      backdropFilter: 'blur(10px)',
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
    },
    input: {
      padding: '0.75rem 1rem',
      borderRadius: '0.75rem',
      fontSize: '1rem',
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
    },
    phoneFrame: {
      width: '360px',
      height: '740px',
      borderRadius: '40px',
      border: '1px solid rgba(255, 255, 255, 0.1)',
    },
  },
} as const;

export type DesignSystem = typeof designSystem;
