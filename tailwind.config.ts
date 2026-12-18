import type { Config } from "tailwindcss";
export default {
  darkMode: ["selector", '[data-theme="dark"]'],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "var(--solid)",
        foreground: "var(--ink)",
        border: "var(--line)",
        ring: "var(--accent)",
        card: {
          DEFAULT: "var(--solid)",
          foreground: "var(--ink)"
        },
        muted: {
          DEFAULT: "var(--sub)",
          foreground: "var(--muted)"
        },
        primary: {
          DEFAULT: "var(--button)",
          foreground: "var(--on)"
        }
      }
    }
  },
  plugins: []
} satisfies Config;