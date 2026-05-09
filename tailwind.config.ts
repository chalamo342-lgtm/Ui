import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'vibe-pink': '#FF1493',
        'vibe-purple': '#A855F7',
        'vibe-violet': '#7C3AED',
        'vibe-cyan': '#00D9FF',
        'vibe-black': '#000000',
        'vibe-dark': '#0A0A0A',
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-vibe': 'linear-gradient(135deg, #FF1493 0%, #A855F7 50%, #7C3AED 100%)',
        'gradient-vibe-reverse': 'linear-gradient(135deg, #7C3AED 0%, #A855F7 50%, #FF1493 100%)',
      },
      boxShadow: {
        'glow-pink': '0 0 20px rgba(255, 20, 147, 0.5)',
        'glow-purple': '0 0 20px rgba(168, 85, 247, 0.5)',
        'glow-violet': '0 0 20px rgba(124, 58, 237, 0.5)',
        'glow-cyan': '0 0 20px rgba(0, 217, 255, 0.5)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
