import React from 'react';
import { useAnimatedNumber } from '../../hooks/useAnimatedNumber';

/**
 * KpiCard — apex-ui
 *
 * A premium animated KPI card for dashboards.
 *
 * @prop {string}  label      - Metric label (e.g. "Total Revenue")
 * @prop {number}  value      - Numeric value to display & animate
 * @prop {string}  [prefix]   - Text before the number (e.g. "$")
 * @prop {string}  [suffix]   - Text after the number (e.g. "%", "k")
 * @prop {string}  [badge]    - Change badge text (e.g. "+18%")
 * @prop {boolean} [badgeUp]  - true = green badge, false = red badge
 * @prop {string}  [sublabel] - Small helper text below the value
 * @prop {string}  [icon]     - Emoji or icon character
 * @prop {number}  [delay]    - Animation delay in ms (default: 0)
 *
 * @example
 * <KpiCard
 *   label="Total Revenue"
 *   value={88000}
 *   prefix="$"
 *   badge="+18%"
 *   badgeUp
 *   sublabel="vs $74,500 last month"
 * />
 */
export function KpiCard({
  label,
  value,
  prefix = '',
  suffix = '',
  badge,
  badgeUp,
  sublabel,
  icon,
  delay = 0,
}) {
  const animated = useAnimatedNumber(value);
  const formatted = animated >= 1000 ? animated.toLocaleString() : animated;

  return (
    <div
      className="apex-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        animation: `fadeUp 0.55s ${delay}ms cubic-bezier(0.22,1,0.36,1) both`,
      }}
    >
      {/* Label row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{
          fontSize: '0.72rem',
          fontWeight: 600,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: 'var(--apex-muted)',
        }}>
          {label}
        </span>
        {icon && (
          <span style={{
            width: 28, height: 28, borderRadius: 8,
            background: 'var(--apex-glow)',
            border: '1px solid rgba(245,166,35,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14,
          }}>
            {icon}
          </span>
        )}
      </div>

      {/* Value row */}
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10 }}>
        <span style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: '2rem',
          fontWeight: 500,
          letterSpacing: '-0.02em',
          color: 'var(--apex-text)',
          lineHeight: 1,
        }}>
          {prefix}{formatted}{suffix}
        </span>
        {badge && (
          <span
            className={badgeUp ? 'apex-badge-up' : 'apex-badge-down'}
            style={{ marginBottom: 4 }}
          >
            {badge}
          </span>
        )}
      </div>

      {/* Sublabel */}
      {sublabel && (
        <span style={{ fontSize: '0.75rem', color: 'var(--apex-muted)' }}>
          {sublabel}
        </span>
      )}
    </div>
  );
}

/**
 * KpiGrid — convenience wrapper that places KpiCards in a responsive grid.
 *
 * @prop {React.ReactNode} children
 * @prop {number} [cols=4] - Number of columns (default 4, responsive to 2 on md)
 */
export function KpiGrid({ children, cols = 4 }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: `repeat(${cols}, 1fr)`,
      gap: 16,
    }}>
      {children}
    </div>
  );
}
