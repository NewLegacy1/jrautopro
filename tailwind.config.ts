import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#050505",
        lime: "#BEF264",
        amber: "#F59E0B",
        "lime/10": "rgba(190, 242, 100, 0.1)",
        "lime/20": "rgba(190, 242, 100, 0.2)",
        "amber/10": "rgba(245, 158, 11, 0.1)",
        "amber/20": "rgba(245, 158, 11, 0.2)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      animation: {
        "border-beam": "border-beam 3s linear infinite",
        "grid-shimmer": "grid-shimmer 8s ease-in-out infinite",
      },
      keyframes: {
        "border-beam": {
          "0%, 100%": { offsetDistance: "0%" },
          "50%": { offsetDistance: "100%" },
        },
        "grid-shimmer": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, rgba(190, 242, 100, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(190, 242, 100, 0.03) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "24px 24px",
      },
    },
  },
  plugins: [],
};

export default config;
