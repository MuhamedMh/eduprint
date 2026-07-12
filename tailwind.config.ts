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
        navy: {
          DEFAULT: "#1a2744",
          50: "#f0f3f8",
          100: "#d9e0ec",
          200: "#b3c1d9",
          300: "#8da2c6",
          400: "#6783b3",
          500: "#1a2744",
          600: "#162038",
          700: "#121a2c",
          800: "#0d1320",
          900: "#080c14",
        },
        gold: {
          DEFAULT: "#c9a962",
          50: "#faf7ef",
          100: "#f3ebda",
          200: "#e7d7b5",
          300: "#dbc390",
          400: "#c9a962",
          500: "#b8944a",
          600: "#9a7a3d",
          700: "#7c6131",
          800: "#5e4825",
          900: "#403018",
        },
      },
      fontFamily: {
        arabic: ["var(--font-cairo)", "Tahoma", "Arial", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "fade-in-up": "fadeInUp 0.6s ease-out forwards",
        "slide-in-right": "slideInRight 0.5s ease-out forwards",
        "pulse-soft": "pulseSoft 2s ease-in-out infinite",
        "scan-pulse": "scanPulse 2s ease-in-out infinite",
        "scan-line": "scanLine 1.2s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        scanPulse: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(201, 169, 98, 0.4)" },
          "50%": { boxShadow: "0 0 0 12px rgba(201, 169, 98, 0)" },
        },
        scanLine: {
          "0%": { top: "10%", opacity: "0.3" },
          "50%": { opacity: "1" },
          "100%": { top: "90%", opacity: "0.3" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
