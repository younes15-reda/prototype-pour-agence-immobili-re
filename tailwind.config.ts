import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        gold: {
          50: "#FDFBF7",
          100: "#F7F0E1",
          200: "#EBDCAD",
          300: "#DFC879",
          400: "#D4AF37",
          500: "#C5A059", // Main Accent Gold
          600: "#B08A42",
          700: "#8E6B2D",
          800: "#6C4F1F",
          900: "#4B3613",
        },
        dark: {
          950: "#090C13",
          900: "#0F141C", // Main Dark BG
          850: "#141C29",
          800: "#1A2332", // Card Dark BG
          700: "#253046",
          600: "#364562",
        },
        cream: {
          50: "#FFFFFF",
          100: "#FAF9F6", // Main Light BG
          200: "#F4F1EA",
          300: "#E7E2D5",
        },
        emerald: {
          950: "#041812",
          900: "#07271D",
          800: "#0B3B2B",
          700: "#11523D",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "Plus Jakarta Sans", "Inter", "sans-serif"],
      },
      boxShadow: {
        luxury: "0 20px 40px -15px rgba(0, 0, 0, 0.08)",
        "luxury-dark": "0 20px 40px -15px rgba(0, 0, 0, 0.5)",
        gold: "0 10px 30px -10px rgba(197, 160, 89, 0.3)",
        glass: "0 8px 32px 0 rgba(0, 0, 0, 0.05)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "shimmer": "shimmer 2.5s infinite linear",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
