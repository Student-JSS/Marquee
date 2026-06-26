/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Playfair Display", "Georgia", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      colors: {
        ink: {
          950: "#0a0d14",
          900: "#11151f",
          800: "#171c29",
          700: "#232a3b",
          600: "#343d54",
        },
        gold: {
          300: "#f3d98b",
          400: "#e8c468",
          500: "#dba934",
          600: "#b8862a",
        },
        rose: {
          400: "#ec7f96",
          500: "#e25d78",
        },
        cream: "#f4efe4",
      },
      backgroundImage: {
        "film-grain":
          "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.035) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};
