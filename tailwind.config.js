/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#121212',
        surface: '#F1F1F1',
        accent: { DEFAULT: '#FF6A13', hover: '#E85A05', deep: '#B84A00' },
        line: '#E6E6E6',
        text: '#161616',
        muted: '#6E6E6E',
        ok: '#22C55E',
      },
      fontFamily: {
        display: ['Manrope', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: { card: '24px', shell: '32px' },
      maxWidth: { site: '1240px' },
    },
  },
  plugins: [],
};
