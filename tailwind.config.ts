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
        // Accent Principal : Terracotta d'Oran & Argile
        terracotta: {
          50: "#FDF5F3",
          100: "#FAE8E3",
          200: "#F4CFC5",
          300: "#EE9F8B",
          400: "#E86F52", // Argile Claire (AA sur #0F1F1C & #172C28)
          500: "#B8432B", // Terracotta Brûlée (AA 5.42:1 sur blanc)
          600: "#9E3520", // Terracotta Profond
          700: "#7E2918",
          800: "#5E1E12",
          900: "#3E140C",
        },
        // Base 1 : Vert Cyprès Minéral
        dark: {
          950: "#081210",
          900: "#0F1F1C",
          850: "#132622",
          800: "#172C28",
          700: "#203B36",
          600: "#31534D",
        },
        // Base Claire : Craie Calcaire Minérale
        cream: {
          50: "#FFFFFF",
          100: "#F7F6F2",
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
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 28px -12px rgba(15, 31, 28, 0.10)",
        "card-dark": "0 14px 32px -14px rgba(0, 0, 0, 0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
