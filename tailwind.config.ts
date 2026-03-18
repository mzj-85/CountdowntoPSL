import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        "psl-green": "#21D685",
        "dark-header": "#0F1117",
        "dark-default": "#161820",
        "dark-card": "#1E2029",
      },
      keyframes: {
        "slide-down": {
          "0%": { transform: "translateY(-100%)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "digit-pulse": {
          "0%, 100%": { color: "white" },
          "50%": { color: "#21D685" },
        },
      },
      animation: {
        "slide-down": "slide-down 0.35s ease-out forwards",
        "digit-pulse": "digit-pulse 0.4s ease-in-out",
      },
    },
  },
  plugins: [],
};
export default config;
