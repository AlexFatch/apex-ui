/**
 * APEX UI — Theme Tokens
 * Import this file once in your app root (e.g. main.jsx or globals.css).
 * CSS variables power dark/light mode; Tailwind tokens reference them.
 */

const apexTokens = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');

  /* ── Dark Mode (default) ─────────────────────────── */
  :root {
    --apex-bg:       #0e0e10;
    --apex-surface:  #16161a;
    --apex-surface2: #1e1e24;
    --apex-border:   rgba(255, 255, 255, 0.07);
    --apex-accent:   #f5a623;
    --apex-accent2:  #e8813a;
    --apex-green:    #3ecf8e;
    --apex-red:      #ff5a5a;
    --apex-text:     #f0ede8;
    --apex-muted:    #7a7885;
    --apex-glow:     rgba(245, 166, 35, 0.15);
  }

  /* ── Light Mode ──────────────────────────────────── */
  .light, [data-theme="light"] {
    --apex-bg:       #f5f3ef;
    --apex-surface:  #ffffff;
    --apex-surface2: #efefeb;
    --apex-border:   rgba(0, 0, 0, 0.08);
    --apex-accent:   #d4880a;
    --apex-accent2:  #c26b1e;
    --apex-green:    #1a9e63;
    --apex-red:      #e03e3e;
    --apex-text:     #1a1a1e;
    --apex-muted:    #8a8794;
    --apex-glow:     rgba(212, 136, 10, 0.12);
  }

  /* ── Base Resets ─────────────────────────────────── */
  *, *::before, *::after { box-sizing: border-box; }

  body {
    font-family: 'Syne', sans-serif;
    background: var(--apex-bg);
    color: var(--apex-text);
    transition: background 0.3s ease, color 0.3s ease;
  }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--apex-bg); }
  ::-webkit-scrollbar-thumb { background: var(--apex-accent); border-radius: 2px; }

  /* ── Shared Animations ───────────────────────────── */
  @keyframes apexFadeUp {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes apexPulseDot {
    0%, 100% { opacity: 1; transform: scale(1); }
    50%       { opacity: 0.4; transform: scale(0.7); }
  }
  @keyframes apexSpin {
    to { transform: rotate(360deg); }
  }

  .apex-fade-up   { animation: apexFadeUp 0.55s cubic-bezier(0.22,1,0.36,1) both; }
  .apex-fade-up-2 { animation: apexFadeUp 0.55s 0.08s cubic-bezier(0.22,1,0.36,1) both; }
  .apex-fade-up-3 { animation: apexFadeUp 0.55s 0.16s cubic-bezier(0.22,1,0.36,1) both; }
  .apex-fade-up-4 { animation: apexFadeUp 0.55s 0.24s cubic-bezier(0.22,1,0.36,1) both; }
  .apex-fade-up-5 { animation: apexFadeUp 0.55s 0.32s cubic-bezier(0.22,1,0.36,1) both; }
`;

export default apexTokens;

// ── JS token object (for inline styles / dynamic usage) ──────────────────────
export const apexColors = {
  dark: {
    bg: "#0e0e10", surface: "#16161a", surface2: "#1e1e24",
    border: "rgba(255,255,255,0.07)", accent: "#f5a623", accent2: "#e8813a",
    green: "#3ecf8e", red: "#ff5a5a", text: "#f0ede8", muted: "#7a7885",
    glow: "rgba(245,166,35,0.15)",
  },
  light: {
    bg: "#f5f3ef", surface: "#ffffff", surface2: "#efefeb",
    border: "rgba(0,0,0,0.08)", accent: "#d4880a", accent2: "#c26b1e",
    green: "#1a9e63", red: "#e03e3e", text: "#1a1a1e", muted: "#8a8794",
    glow: "rgba(212,136,10,0.12)",
  },
};
