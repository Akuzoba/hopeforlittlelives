/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1A3E72', // Royal Blue
        secondary: '#D9A441', // Gold
        accent: '#555E6F', // Cool Gray
        light: '#F8F9FA', // Soft White
        dark: '#1E293B', // Text Dark
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
