/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#768e54',
          foreground: '#ffffff',
        },
        background: '#F9F9F9',
        foreground: '#0D0D0D',
        card: {
          DEFAULT: '#ffffff',
          foreground: '#0D0D0D',
        },
        border: '#333333',
      },
    },
  },
  plugins: [],
}
