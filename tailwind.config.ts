import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        "brand-navy": "#0f1a2b",
        "brand-gold": "#c6a15b",
        "brand-gold-soft": "#e0c58f",
        "brand-gray": "#d7d9de",
        "brand-muted": "#5c6472"
      }
    }
  },
  plugins: []
};

export default config;
