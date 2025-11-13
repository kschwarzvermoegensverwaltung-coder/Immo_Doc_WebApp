import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Duken & v. Wangenheim Brand Colors
        dvw: {
          red: {
            DEFAULT: '#C81441',
            light: '#DF1648',
            dark: '#990F32',
            darker: '#6B0B23',
          },
          black: {
            DEFAULT: '#1F1F1F',
            super: '#000000',
          },
          grey: {
            light: '#F7F7F7',
            mid: '#BFBFBF',
          },
          white: '#FFFFFF',
        },
        // Semantic colors
        primary: '#C81441',
        secondary: '#1F1F1F',
        background: '#FFFFFF',
        foreground: '#1F1F1F',
      },
      fontFamily: {
        signifier: ['Signifier', 'serif'],
        haas: ['Neue Haas Unica Pro', 'sans-serif'],
        sans: ['Neue Haas Unica Pro', 'system-ui', 'sans-serif'],
        serif: ['Signifier', 'Georgia', 'serif'],
      },
      fontSize: {
        'dvw-h1': ['3rem', { lineHeight: '1.2', fontWeight: '300' }],
        'dvw-h2': ['2rem', { lineHeight: '1.3', fontWeight: '300' }],
        'dvw-h3': ['1.5rem', { lineHeight: '1.4', fontWeight: '400' }],
        'dvw-body': ['1rem', { lineHeight: '1.6', fontWeight: '300' }],
        'dvw-body-medium': ['1rem', { lineHeight: '1.6', fontWeight: '500' }],
      },
    },
  },
  plugins: [],
};

export default config;
