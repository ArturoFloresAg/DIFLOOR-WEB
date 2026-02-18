/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#c20a38",
        "background-light": "#f8f5f6",
        "background-dark": "#221014",
      },
      fontFamily: {
        "display": ["Newsreader", "serif"]
      },
      borderRadius: {
        "DEFAULT": "0.5rem",
        "lg": "1rem",
        "xl": "1.5rem", 
        "full": "9999px"
      },
    },
  },
  plugins: [],
}
