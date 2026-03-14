import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#fdf8f8',
          100: '#faefef',
          200: '#f5dddd',
          300: '#f0c1c1',
          400: '#e79f9f',
          500: '#db7878',
          600: '#c55656',
          700: '#a64343',
          800: '#8b3939',
          900: '#753434',
        },
        champagne: {
          50: '#fcfcf9',
          100: '#f8f8ef',
          200: '#efefe0',
          300: '#e3e3c8',
          400: '#d1d1a6',
          500: '#c2c28a',
          600: '#afaf6f',
          700: '#929257',
        },
        ivory: '#fffff0',
        lavender: {
          50: '#fbfaff',
          100: '#f6f5ff',
          200: '#eeebff',
          300: '#e1ddff',
          400: '#cxc3ff',
          500: '#b7a2ff',
        }
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'serif'],
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      backgroundImage: {
        'floral-pattern': "url('/images/floral-bg.png')",
        'gold-gradient': 'linear-gradient(to right, #bf953f, #fcf6ba, #b38728, #fbf5b7, #aa771c)',
      }
    },
  },
  plugins: [],
};
export default config;
