/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        surface: {
          dark: '#0B0D10',
          card: '#12161C',
          border: '#1F2630',
        },
        accent: {
          DEFAULT: '#38BDF8',
          hover: '#0EA5E9',
        },
      },
    },
  },
  plugins: [],
};
