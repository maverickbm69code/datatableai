import type { Config } from "tailwindcss";

/**
 * Charte DaTable. Les couleurs sont des canaux RGB définis dans src/index.css
 * (une seule source de vérité) pour que les opacités Tailwind fonctionnent.
 */
const rgb = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ['"Instrument Sans Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      colors: {
        cream: rgb("cream"),
        paper: rgb("paper"),
        ticket: rgb("ticket"),
        navy: { DEFAULT: rgb("navy"), 2: rgb("navy-2"), line: rgb("navy-line") },
        indigo: { DEFAULT: rgb("indigo"), deep: rgb("indigo-deep"), pale: rgb("indigo-pale"), soft: rgb("indigo-soft") },
        orange: rgb("orange"),
        muted: rgb("muted"),
        ok: rgb("ok"),
      },
      borderRadius: { sm: "8px", md: "12px", lg: "18px", xl: "28px" },
      boxShadow: {
        card: "0 1px 2px rgb(14 19 47 / 0.05), 0 8px 24px -12px rgb(14 19 47 / 0.12)",
        lift: "0 18px 40px -14px rgb(14 19 47 / 0.22)",
        ticket: "0 40px 80px -30px rgb(14 19 47 / 0.34), 0 10px 24px -14px rgb(14 19 47 / 0.18)",
      },
    },
  },
  plugins: [],
} satisfies Config;
