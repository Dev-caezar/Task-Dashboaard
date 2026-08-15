/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F6F3EC',
        ink: '#20232B',
        card: '#FFFDF7',
        line: '#DCD5C3',
        todo: {
          DEFAULT: '#5B6472',
          bg: '#EBEDF0',
        },
        progress: {
          DEFAULT: '#B8791A',
          bg: '#FBEFDB',
        },
        done: {
          DEFAULT: '#2F7A52',
          bg: '#E4F3EA',
        },
        rust: '#C05A3B',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(32,35,43,0.06), 0 2px 8px rgba(32,35,43,0.05)',
        pin: '0 4px 10px rgba(32,35,43,0.12)',
      },
    },
  },
  plugins: [],
}
