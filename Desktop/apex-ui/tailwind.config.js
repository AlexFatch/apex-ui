/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // ── APEX Brand Tokens ──────────────────────────────
        apex: {
          bg:       "var(--apex-bg)",
          surface:  "var(--apex-surface)",
          surface2: "var(--apex-surface2)",
          border:   "var(--apex-border)",
          accent:   "var(--apex-accent)",
          accent2:  "var(--apex-accent2)",
          green:    "var(--apex-green)",
          red:      "var(--apex-red)",
          text:     "var(--apex-text)",
          muted:    "var(--apex-muted)",
          glow:     "var(--apex-glow)",
        },
      },
      fontFamily: {
        display: ["Syne", "sans-serif"],
        mono:    ["DM Mono", "monospace"],
      },
      borderRadius: {
        apex: "16px",
        "apex-sm": "10px",
      },
      boxShadow: {
        "apex-card": "0 8px 40px rgba(0,0,0,0.25)",
        "apex-glow": "0 0 0 1px rgba(245,166,35,0.15), 0 8px 40px rgba(0,0,0,0.25)",
      },
      animation: {
        "fade-up":   "apexFadeUp 0.55s cubic-bezier(0.22,1,0.36,1) both",
        "pulse-dot": "apexPulseDot 1.2s ease-in-out infinite",
        "spin-slow": "spin 0.7s linear infinite",
        "count-up":  "apexCountUp 0.9s cubic-bezier(0.22,1,0.36,1) both",
      },
      keyframes: {
        apexFadeUp: {
          from: { opacity: 0, transform: "translateY(18px)" },
          to:   { opacity: 1, transform: "translateY(0)" },
        },
        apexPulseDot: {
          "0%,100%": { opacity: 1, transform: "scale(1)" },
          "50%":     { opacity: 0.4, transform: "scale(0.7)" },
        },
        apexCountUp: {
          from: { opacity: 0 },
          to:   { opacity: 1 },
        },
      },
    },
  },
  plugins: [],
};
