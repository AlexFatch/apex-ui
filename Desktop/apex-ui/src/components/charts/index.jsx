/**
 * APEX UI — Chart Components
 *
 * Components:
 *   <ApexAreaChart />   — multi-series area chart with gradient fills
 *   <ApexBarChart />    — vertical bar chart with accent styling
 *   <ApexDonutChart />  — donut/pie chart with legend
 *
 * All charts are built on Recharts and styled with APEX design tokens.
 *
 * Usage:
 *   import { ApexAreaChart, ApexDonutChart } from '@apex-ui/dashboard/charts';
 */

import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { apexColors } from "../theme/tokens.js";

// ── Shared Custom Tooltip ─────────────────────────────────────────────────────
function ApexTooltip({ active, payload, label, formatter }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "var(--apex-surface)", border: "1px solid var(--apex-border)",
      borderRadius: 10, padding: "10px 14px",
      fontFamily: "'DM Mono', monospace", fontSize: "0.78rem",
    }}>
      {label && <div style={{ color: "var(--apex-muted)", marginBottom: 6 }}>{label}</div>}
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color, marginBottom: 2 }}>
          {p.name}: {formatter ? formatter(p.value, p.name) : p.value}
        </div>
      ))}
    </div>
  );
}

// ── ApexAreaChart ─────────────────────────────────────────────────────────────
/**
 * @param {Array}   data         — array of data objects
 * @param {Array}   series       — [{ key, label, color? }] — series definitions
 * @param {string}  xKey         — key for x-axis values (default "name")
 * @param {number}  height       — chart height in px (default 220)
 * @param {boolean} isDark       — toggles color set (default true)
 * @param {Function} yFormatter  — formats y-axis ticks (e.g. v => `$${v}`)
 * @param {Function} tipFormatter — formats tooltip values
 * @param {string}  title        — optional chart title
 * @param {string}  subtitle     — optional subtitle / date range
 */
export function ApexAreaChart({
  data,
  series = [],
  xKey = "name",
  height = 220,
  isDark = true,
  yFormatter,
  tipFormatter,
  title,
  subtitle,
}) {
  const C = isDark ? apexColors.dark : apexColors.light;
  const defaultColors = [C.accent, C.green, C.red, C.muted];

  return (
    <div style={{
      background: "var(--apex-surface)", border: "1px solid var(--apex-border)",
      borderRadius: 16, padding: 24,
      transition: "border-color 0.2s, box-shadow 0.2s",
    }}>
      {(title || subtitle) && (
        <div style={{ marginBottom: 20 }}>
          {title && <div style={{ fontWeight: 700, fontSize: "0.9rem", letterSpacing: "0.04em", marginBottom: 2 }}>{title}</div>}
          {subtitle && <div style={{ color: "var(--apex-muted)", fontSize: "0.75rem", fontFamily: "'DM Mono', monospace" }}>{subtitle}</div>}
        </div>
      )}
      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={data} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
          <defs>
            {series.map((s, i) => {
              const color = s.color || defaultColors[i % defaultColors.length];
              return (
                <linearGradient key={s.key} id={`apex-grad-${s.key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor={color} stopOpacity={0.25} />
                  <stop offset="95%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              );
            })}
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
          <XAxis dataKey={xKey} tick={{ fill: C.muted, fontSize: 11, fontFamily: "DM Mono" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: C.muted, fontSize: 11, fontFamily: "DM Mono" }} axisLine={false} tickLine={false} tickFormatter={yFormatter} />
          <Tooltip content={<ApexTooltip formatter={tipFormatter} />} />
          {series.map((s, i) => {
            const color = s.color || defaultColors[i % defaultColors.length];
            return (
              <Area key={s.key} type="monotone" dataKey={s.key} name={s.label || s.key}
                stroke={color} strokeWidth={2} fill={`url(#apex-grad-${s.key})`} dot={false} />
            );
          })}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

// ── ApexBarChart ──────────────────────────────────────────────────────────────
/**
 * @param {Array}   data         — array of data objects
 * @param {Array}   series       — [{ key, label, color? }]
 * @param {string}  xKey         — key for x-axis (default "name")
 * @param {number}  height       — chart height (default 220)
 * @param {boolean} isDark
 * @param {Function} yFormatter
 * @param {Function} tipFormatter
 * @param {string}  title
 * @param {string}  subtitle
 * @param {boolean} stacked      — stacked bars (default false)
 */
export function ApexBarChart({
  data,
  series = [],
  xKey = "name",
  height = 220,
  isDark = true,
  yFormatter,
  tipFormatter,
  title,
  subtitle,
  stacked = false,
}) {
  const C = isDark ? apexColors.dark : apexColors.light;
  const defaultColors = [C.accent, C.green, C.red, C.muted];

  return (
    <div style={{
      background: "var(--apex-surface)", border: "1px solid var(--apex-border)",
      borderRadius: 16, padding: 24,
    }}>
      {(title || subtitle) && (
        <div style={{ marginBottom: 20 }}>
          {title && <div style={{ fontWeight: 700, fontSize: "0.9rem", letterSpacing: "0.04em", marginBottom: 2 }}>{title}</div>}
          {subtitle && <div style={{ color: "var(--apex-muted)", fontSize: "0.75rem", fontFamily: "'DM Mono', monospace" }}>{subtitle}</div>}
        </div>
      )}
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={data} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
          <XAxis dataKey={xKey} tick={{ fill: C.muted, fontSize: 11, fontFamily: "DM Mono" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: C.muted, fontSize: 11, fontFamily: "DM Mono" }} axisLine={false} tickLine={false} tickFormatter={yFormatter} />
          <Tooltip content={<ApexTooltip formatter={tipFormatter} />} />
          {series.map((s, i) => {
            const color = s.color || defaultColors[i % defaultColors.length];
            return (
              <Bar key={s.key} dataKey={s.key} name={s.label || s.key}
                fill={color} radius={[4, 4, 0, 0]}
                stackId={stacked ? "stack" : undefined} />
            );
          })}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

// ── ApexDonutChart ────────────────────────────────────────────────────────────
/**
 * @param {Array}   data         — [{ name, value }]
 * @param {number}  height       — chart height (default 200)
 * @param {boolean} isDark
 * @param {string}  title
 * @param {string}  subtitle
 * @param {Array}   colors       — override color array
 * @param {Function} formatter   — tooltip value formatter
 */
export function ApexDonutChart({
  data = [],
  height = 200,
  isDark = true,
  title,
  subtitle,
  colors,
  formatter = (v) => `${v}%`,
}) {
  const C = isDark ? apexColors.dark : apexColors.light;
  const defaultColors = isDark
    ? [C.accent, C.accent2, C.green, C.muted]
    : [C.accent, C.accent2, C.green, C.muted];
  const chartColors = colors || defaultColors;

  return (
    <div style={{
      background: "var(--apex-surface)", border: "1px solid var(--apex-border)",
      borderRadius: 16, padding: 24, display: "flex", flexDirection: "column",
    }}>
      {(title || subtitle) && (
        <div style={{ marginBottom: 16 }}>
          {title && <div style={{ fontWeight: 700, fontSize: "0.9rem", letterSpacing: "0.04em", marginBottom: 2 }}>{title}</div>}
          {subtitle && <div style={{ color: "var(--apex-muted)", fontSize: "0.75rem", fontFamily: "'DM Mono', monospace" }}>{subtitle}</div>}
        </div>
      )}
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius="55%" outerRadius="80%"
            paddingAngle={3} dataKey="value">
            {data.map((_, i) => (
              <Cell key={i} fill={chartColors[i % chartColors.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={formatter}
            contentStyle={{
              background: "var(--apex-surface)", border: "1px solid var(--apex-border)",
              borderRadius: 8, fontFamily: "DM Mono", fontSize: 11,
            }}
          />
        </PieChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 12px", marginTop: 8 }}>
        {data.map((d, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.75rem" }}>
            <div style={{ width: 8, height: 8, borderRadius: 2, background: chartColors[i % chartColors.length], flexShrink: 0 }} />
            <span style={{ color: "var(--apex-muted)" }}>{d.name}</span>
            <span style={{ marginLeft: "auto", fontFamily: "'DM Mono', monospace", fontWeight: 500 }}>
              {formatter(d.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
