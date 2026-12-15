
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: "#07111F",
        panel: "#101D2D",
        accent: "#19C3A3",
        muted: "#8FA1B8"
      }
    }
  },
  plugins: []
};

export default config;
