import type { Config } from 'tailwindcss';
import defaultTheme from 'tailwindcss/defaultTheme';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          green: '#00ff41',
          'green-dark': '#00dd2f',
          'green-bright': '#39ff14',
          black: '#0a0e27',
          'black-light': '#1a1f3a',
          'black-lighter': '#2d3451',
        },
      },
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
        'mono': ['JetBrains Mono', ...defaultTheme.fontFamily.mono],
      },
      textShadow: {
        'neon-green': '0 0 10px rgba(0, 255, 65, 0.5), 0 0 20px rgba(0, 255, 65, 0.3)',
        'neon-green-sm': '0 0 5px rgba(0, 255, 65, 0.4)',
        'neon-green-lg': '0 0 20px rgba(0, 255, 65, 0.6), 0 0 30px rgba(0, 255, 65, 0.4)',
      },
      boxShadow: {
        'neon-green': '0 0 10px rgba(0, 255, 65, 0.4), inset 0 0 10px rgba(0, 255, 65, 0.1)',
        'neon-green-sm': '0 0 5px rgba(0, 255, 65, 0.3)',
        'neon-green-lg': '0 0 20px rgba(0, 255, 65, 0.6), 0 0 30px rgba(0, 255, 65, 0.3)',
      },
      borderColor: {
        neon: {
          green: 'rgba(0, 255, 65, 0.5)',
        },
      },
      animation: {
        'pulse-neon': 'pulse-neon 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        'pulse-neon': {
          '0%, 100%': { opacity: '1', textShadow: '0 0 10px rgba(0, 255, 65, 0.5)' },
          '50%': { opacity: '0.8', textShadow: '0 0 20px rgba(0, 255, 65, 0.8)' },
        },
        'glow': {
          '0%, 100%': { boxShadow: '0 0 10px rgba(0, 255, 65, 0.4)' },
          '50%': { boxShadow: '0 0 20px rgba(0, 255, 65, 0.8)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
