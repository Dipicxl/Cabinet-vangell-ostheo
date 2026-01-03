const defaultTheme = require("tailwindcss/defaultTheme");

module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1f2937", // Navy blue for premium minimal design
          light: "#4b5563",
          dark: "#0f172a",
        },
        secondary: {
          DEFAULT: "#f5f5f4", // Off‑white background
          light: "#f8fafc",
        },
        accent: {
          DEFAULT: "#a8b4c4", // Soft blue accent
          light: "#cbd5e1",
        },
        muted: {
          DEFAULT: "#64748b", // Muted grey for text
        },
      },
      fontFamily: {
        sans: ["Inter", ...defaultTheme.fontFamily.sans],
        heading: ["Poppins", ...defaultTheme.fontFamily.sans],
      },
    },
  },
  plugins: [],
};