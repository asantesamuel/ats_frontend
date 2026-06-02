/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#202124",
        muted: "#5f6368",
        line: "#d9dee3",
        panel: "#f7f8fa",
        brand: "#1f6feb",
        success: "#137333",
        danger: "#b3261e",
      },
      borderRadius: {
        ui: "8px",
      },
    },
  },
  plugins: [],
};
