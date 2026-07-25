import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#F47C20",
        "primary-dark": "#D9670F",
        accent: "#FF9A3D",
        graphite: "#232A2F",
        "graphite-light": "#2F373D",
        bg: "#F7F8FA",
        ink: "#1B1F23",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
      },
    },
  },
  plugins: [],
};

export default config;
