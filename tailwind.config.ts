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
        // Editorial Accent: Terracotta d'Oran & Argile (replaces legacy gold scale cleanly across all routes)
        gold: {
          50: "#FDF5F3",
          100: "#FAE8E3",
          200: "#F4CFC5",
          300: "#EE9F8B",
          400: "#E86F52", // Argile Claire (AA on #0F1F1C & #172C28)
          500: "#B8432B", // Terracotta Brûlée (Primary AA accent: 5.42:1 with white text)
          600: "#9E3520", // Terracotta Profond (6.6:1)
          700: "#7E2918",
          800: "#5E1E12",
          900: "#3E140C",
        },
        terracotta: {
          400: "#E86F52",
          500: "#B8432B",
          600: "#9E3520",
        },
        // Base 1: Vert Cyprès Minéral / Ardoise Profonde (replaces legacy #0F141C cold navy)
        dark: {
          950: "#081210",
          900: "#0F1F1C", // Main Dark Base (Vert Cyprès Minéral)
          850: "#132622",
          800: "#172C28", // Elevated Surface Dark
          700: "#203B36",
          600: "#31534D",
        },
        // Light Base: Craie Calcaire Minérale (clean chalk white, not beige)
        cream: {
          50: "#FFFFFF",
          100: "#F7F6F2", // Main Light Base
          200: "#ECEAE3",
          300: "#DCD9CF",
        },
        emerald: {
          950: "#061512",
          900: "#0B241F",
          800: "#123A32",
          700: "#1A5448",
        },
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        luxury: "0 16px 36px -14px rgba(15, 31, 28, 0.12)",
        "luxury-dark": "0 20px 44px -16px rgba(0, 0, 0, 0.55)",
        gold: "0 10px 26px -10px rgba(184, 67, 43, 0.38)",
        terracotta: "0 12px 28px -10px rgba(184, 67, 43, 0.35)",
        glass: "0 6px 20px 0 rgba(15, 31, 28, 0.06)",
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        shimmer: "shimmer 2.5s infinite linear",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.75", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.04)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
