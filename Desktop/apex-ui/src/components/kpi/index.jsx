/**
 * APEX UI — KPI Components
 *
 * Components:
 *   <AnimatedNumber />   — counts up from 0 on mount
 *   <StatBadge />        — up/down/neutral delta badge
 *   <KpiCard />          — full metric card with label, value, badge, sublabel
 *   <KpiGrid />          — responsive auto-grid wrapper for KpiCards
 *
 * Usage:
 *   import { KpiCard, KpiGrid, StatBadge } from '@apex-ui/dashboard/kpi';
 */

import { useState, useEffect } from "react";

// ── AnimatedNumber ────────────────────────────────────────────────────────────
/**
 * @param {number}  value      — target number to count up to
 * @param {string}  prefix     — prepended string, e.g. "$"
 * @param {string}  suffix     — appended string, e.g. "%"
 * @param {number}  duration   — animation duration in ms (default 900)
 */
export function AnimatedNumber({ value, prefix = "", suffix = "", duration = 900 }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const end = parseFloat(String(value).replace(/[^0-9.]/g, ""));
    const start = Date.now();

    const tick = () => {
      const progress = Math.min((Date.now() - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3); // cubic ease-out
      setDisplay(Math.floor(ease * end));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [value, duration]);

  const formatted = display >= 1000 ? display.toLocaleString() : display;
  return <span>{prefix}{formatted}{suffix}</span>;
}

// ── StatBadge ─────────────────────────────────────────────────────────────────
/**
 * @param {string}  value      — display text, e.g. "+18%"
 * @param {"up"|"down"|"neutral"} direction
 */
export function StatBadge({ value, direction = "neutral" }) {
  const styles = {
    up: {
      background: "rgba(62,207,142,0.12)",
      color: "var(--apex-green)",
      border: "1px solid rgba(62,207,142,0.2)",
    },
    down: {
      background: "rgba(255,90,90,0.12)",
      color: "var(--apex-red)",
      border: "1px solid rgba(255,90,90,0.2)",
    },
    neutral: {
      background: "rgba(122,120,133,0.12)",
      color: "var(--apex-muted)",
      border: "1px solid rgba(122,120,133,0.2)",
    },
  };

  return (
    <span style={{
      ...styles[direction],
      borderRadius: 6,
      padding: "2px 8px",
      fontSize: "0.72rem",
      fontFamily: "'DM Mono', monospace",
      fontWeight: 500,
      display: "inline-block",
    }}>
      {value}
    </span>
  );
}

// ── KpiCard ───────────────────────────────────────────────────────────────────
/**
 * @param {string}           label       — metric label (e.g. "Total Revenue")
 * @param {number}           value       — numeric value
 * @param {string}           prefix      — e.g. "$"
 * @param {string}           suffix      — e.g. "%"
 * @param {string}           badge       — delta text, e.g. "+18%"
 * @param {"up"|"down"|"neutral"} badgeDirection
 * @param {string}           sublabel    — small helper text below value
 * @param {string}           icon        — emoji or JSX icon
 * @param {number}           animDelay   — fade-up delay class index (1–5)
 */
export function KpiCard({
  label,
  value,
  prefix = "",
  suffix = "",
  badge,
  badgeDirection = "up",
  sublabel,
  icon,
  animDelay = 1,
}) {
  const delayMap = { 1: "0s", 2: "0.08s", 3: "0.16s", 4: "0.24s", 5: "0.32s" };

  return (
    <div
      style={{
        background: "var(--apex-surface)",
        border: "1px solid var(--apex-border)",
        borderRadius: 16,
        padding: 24,
        display: "flex",
        flexDirection: "column",
        gap: 12,
        transition: "border-color 0.2s, box-shadow 0.2s",
        animation: `apexFadeUp 0.55s ${delayMap[animDelay] || "0s"} cubic-bezier(0.22,1,0.36,1) both`,
        cursor: "default",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = "rgba(245,166,35,0.3)";
        e.currentTarget.style.boxShadow = "0 0 0 1px rgba(245,166,35,0.1), 0 8px 40px rgba(0,0,0,0.25)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = "var(--apex-border)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {/* Label row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{
          fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.12em",
          textTransform: "uppercase", color: "var(--apex-muted)",
        }}>
          {label}
        </span>
        {icon && (
          <span style={{
            width: 28, height: 28, borderRadius: 8,
            background: "var(--apex-glow)", border: "1px solid rgba(245,166,35,0.2)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14,
          }}>
            {icon}
          </span>
        )}
      </div>

      {/* Value + badge */}
      <div style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
        <span style={{
          fontFamily: "'DM Mono', monospace", fontSize: "2rem",
          fontWeight: 500, letterSpacing: "-0.02em", color: "var(--apex-text)",
        }}>
          <AnimatedNumber value={value} prefix={prefix} suffix={suffix} />
        </span>
        {badge && (
          <div style={{ marginBottom: 6 }}>
            <StatBadge value={badge} direction={badgeDirection} />
          </div>
        )}
      </div>

      {/* Sublabel */}
      {sublabel && (
        <span style={{ fontSize: "0.75rem", color: "var(--apex-muted)", lineHeight: 1.4 }}>
          {sublabel}
        </span>
      )}
    </div>
  );
}

// ── KpiGrid ───────────────────────────────────────────────────────────────────
/**
 * Responsive grid wrapper. Defaults to 4-col on desktop, 2 on tablet, 1 on mobile.
 * @param {React.ReactNode} children
 * @param {number}          cols      — max columns (default 4)
 */
export function KpiGrid({ children, cols = 4 }) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
      gap: 16,
    }}>
      {children}
    </div>
  );
}
