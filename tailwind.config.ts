import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f3f7ff",
          500: "#3b6cf7",
          600: "#2f57d9",
          700: "#2645b0",
        },
      },
    },
  },
  plugins: [],
};
export default config;
