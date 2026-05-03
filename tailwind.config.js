/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#013220",
        secondary: "#FFFFFF",
        accent: "#D4AF37",
        button: "#1B5E20",
        "primary-light": "#024d32",
        "accent-light": "#e5c158",
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}