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
        forest: {
          50: "#f0f7f0",
          100: "#d9eeda",
          200: "#b3ddb5",
          300: "#7dc280",
          400: "#4da352",
          500: "#2d8533",
          600: "#206827",
          700: "#1a5420",
          800: "#17421c",
          900: "#133719",
        },
        earth: {
          50: "#fdf8f0",
          100: "#faeedd",
          200: "#f4d9b0",
          300: "#ecbf7a",
          400: "#e29f43",
          500: "#d98420",
          600: "#c06b16",
          700: "#9f5115",
          800: "#804018",
          900: "#693518",
        },
        cream: {
          50: "#fefdf9",
          100: "#fdf9ef",
          200: "#f9f0d8",
          300: "#f3e3b8",
          400: "#ebce8c",
          500: "#e1b660",
        },
        stone: {
          50: "#fafaf9",
          100: "#f5f5f3",
          200: "#e8e7e4",
          300: "#d4d3cf",
          400: "#a9a8a2",
          500: "#77766e",
          600: "#5c5b54",
          700: "#4a4942",
          800: "#3c3b36",
          900: "#33322e",
        }
      },
      fontFamily: {
        display: ["'Playfair Display'", "Georgia", "serif"],
        body: ["'DM Sans'", "system-ui", "sans-serif"],
        mono: ["'DM Mono'", "monospace"],
      },
      animation: {
        "fade-up": "fadeUp 0.5s ease-out forwards",
        "fade-in": "fadeIn 0.4s ease-out forwards",
        "scale-in": "scaleIn 0.3s ease-out forwards",
        "shimmer": "shimmer 2s linear infinite",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      backgroundImage: {
        "grain": "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};

export default config;
