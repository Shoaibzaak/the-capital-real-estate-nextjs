import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fef2f2",
          100: "#fee2e2",
          200: "#fecaca",
          400: "#f87171",
          500: "#dc2626",
          600: "#c8102e",
          700: "#a50d26",
          800: "#991b1b",
          900: "#7f1d1d",
        },
        ink: "#0f172a",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "Segoe UI", "Roboto", "sans-serif"],
      },
      boxShadow: {
        card: "0 2px 12px rgba(15,23,42,0.06)",
        "card-hover": "0 20px 40px rgba(15,23,42,0.14)",
      },
    },
  },
  plugins: [],
};
export default config;
