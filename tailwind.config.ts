import type { Config } from "tailwindcss";

/** Semantic colours. Values live in src/styles/globals.css as RGB channels. */
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        canvas: token("bg"),
        surface: { DEFAULT: token("surface"), raised: token("surface-raised") },
        fg: { DEFAULT: token("text"), muted: token("muted") },
        line: { DEFAULT: token("border"), strong: token("border-strong") },
        accent: { DEFAULT: token("accent"), fg: token("on-accent"), text: token("accent-text") },
        primary: {
          DEFAULT: token("primary"),
          hover: token("primary-hover"),
          fg: token("on-primary"),
          text: token("primary-text"),
        },
        danger: { DEFAULT: token("danger"), fg: token("on-danger") },
        ring: token("ring"),

        // LEGACY: used by pages that are not redesigned yet. Delete with the last usage.
        brand: { primary: "#1A5F3A", secondary: "#D4AF37", light: "#F5F0E6", dark: "#0F172A" },
        emerald: {
          50: "#F0FDF4", 100: "#DCFCE7", 200: "#BBF7D0", 300: "#86EFAC", 400: "#4ADE80",
          500: "#1A5F3A", 600: "#166534", 700: "#15803D", 800: "#166534", 900: "#14532D",
        },
        gold: {
          50: "#FEFCE8", 100: "#FEF9C3", 200: "#FEF08A", 300: "#FDE047", 400: "#FACC15",
          500: "#D4AF37", 600: "#CA8A04", 700: "#A16207", 800: "#854D0E", 900: "#713F12",
        },
        beige: { DEFAULT: "#F5F0E6", 50: "#FEFDFB", 100: "#F5F0E6" },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        heading: ["var(--font-playfair)", "Georgia", "serif"],
        arabic: ["var(--font-amiri)", "serif"],
      },
      borderRadius: { card: "16px", button: "12px" },
      boxShadow: {
        card: "0 1px 2px rgb(28 27 22 / 0.05), 0 8px 24px -12px rgb(28 27 22 / 0.12)",
        lift: "0 2px 4px rgb(28 27 22 / 0.06), 0 16px 32px -12px rgb(28 27 22 / 0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
