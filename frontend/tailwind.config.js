/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
        display: ['"Fraunces"', "Georgia", "serif"],
      },
      colors: {
        brand: {
          50: "#f0f9ff",
          100: "#e0f2fe",
          200: "#bae6fd",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1",
          800: "#075985",
          900: "#0c4a6e",
        },
        ink: {
          950: "#0c1222",
          900: "#141c2e",
          800: "#1e293b",
          700: "#334155",
        },
      },
      boxShadow: {
        soft: "0 4px 24px -4px rgba(15, 23, 42, 0.08), 0 8px 32px -8px rgba(15, 23, 42, 0.06)",
        card: "0 2px 16px -2px rgba(15, 23, 42, 0.06), 0 4px 24px -4px rgba(2, 132, 199, 0.08)",
        lift: "0 12px 40px -12px rgba(15, 23, 42, 0.12), 0 4px 16px -4px rgba(14, 165, 233, 0.1)",
      },
    },
  },
  plugins: [],
};
