/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,mdx}"],
  theme: {
    extend: {
      // Values live in globals.css so light and dark mode share class names.
      colors: {
        paper: "var(--paper)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        rule: "var(--rule)",
        panel: "var(--panel)",
        accent: "var(--accent)",
        copper: "var(--copper)",
      },
      fontFamily: {
        sans: ["var(--font-overpass)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
