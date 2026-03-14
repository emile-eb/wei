import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "var(--color-ink)",
        charcoal: "var(--color-charcoal)",
        ivory: "var(--color-ivory)",
        paper: "var(--color-paper)",
        lantern: "var(--color-lantern)",
        "lantern-deep": "var(--color-lantern-deep)",
        jade: "var(--color-jade)",
        "jade-deep": "var(--color-jade-deep)",
        gold: "var(--color-gold)",
        "text-dark": "var(--color-text-dark)",
        "text-light": "var(--color-text-light)",
        "muted-dark": "var(--color-muted-dark)",
        "muted-light": "var(--color-muted-light)",
        "border-dark": "var(--color-border-dark)",
        "border-light": "var(--color-border-light)"
      },
      boxShadow: {
        warm: "0 14px 36px rgba(10, 8, 6, 0.35)",
        lift: "0 12px 28px rgba(9, 7, 5, 0.18)",
        glow: "0 0 80px rgba(211, 58, 44, 0.18)"
      },
      borderRadius: {
        card: "12px"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"]
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    }
  },
  plugins: []
};

export default config;
