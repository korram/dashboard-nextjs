import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        clay: {
          canvas: "#ede9ff",
          primary: "#7c5cfc",
          deep: "#5b3bd4",
          ink: "#1f1b38",
          muted: "#6e688f",
        },
      },
      borderRadius: {
        shell: "32px",
        clay: "26px",
      },
      boxShadow: {
        "clay-panel":
          "0 18px 40px -14px rgba(102, 76, 214, 0.22), 0 4px 12px rgba(45, 30, 100, 0.05), inset 0 2px 3px rgba(255, 255, 255, 0.92), inset 0 -3px 6px rgba(124, 92, 252, 0.08)",
        "clay-hover":
          "0 24px 48px -12px rgba(102, 76, 214, 0.30), 0 8px 18px rgba(45, 30, 100, 0.07), inset 0 2px 4px rgba(255, 255, 255, 0.96)",
        "clay-sidebar":
          "12px 18px 40px -12px rgba(91, 59, 212, 0.45), inset 0 2px 3px rgba(255, 255, 255, 0.38), inset -4px -8px 20px rgba(45, 24, 130, 0.28)",
        "clay-dock":
          "0 20px 44px -10px rgba(72, 48, 168, 0.28), inset 0 2px 4px rgba(255, 255, 255, 0.95)",
      },
    },
  },
  plugins: [],
};

export default config;
