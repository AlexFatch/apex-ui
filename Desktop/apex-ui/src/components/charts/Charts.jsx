import React from 'react';
import {
  AreaChart as ReAreaChart, Area,
  BarChart as ReBarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts';

// ── Shared tooltip ─────────────────────────────────────────
function ApexTooltip({ active, payload, label, formatter }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'var(--apex-surface)',
      border: '1px solid var(--apex-border)',
      borderRadius: 10,
      padding: '10px 14px',
      fontFamily: "'DM Mono', monospace",
      fontSize: '0.78rem',
    }}>
      <div style={{ color: 'var(--apex-muted)', marginBottom: 4 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color }}>
          {p.name}: {formatter ? formatter(p.value, p.name) : p.value}
        </div>
      ))}
    </div>
  );
}

// ── ApexAreaChart ──────────────────────────────────────────
/**
 * ApexAreaChart — Multi-series area chart with gradient fills.
 *
 * @prop {Array}    data        - Array of data objects
 * @prop {Array}    series      - [{ key, name, color }]
 * @prop {string}   xKey        - Key for the x-axis (e.g. 'month')
 * @prop {number}   [height]    - Chart height in px (default: 220)
 * @prop {Function} [formatter] - (value, name) => string for tooltip
 * @prop {string}   [title]
 * @prop {string}   [subtitle]
 *
 * @example
 * <ApexAreaChart
 *   title="Revenue Trend"
 *   data={revenueData}
 *   xKey="month"
 *   series={[
 *     { key: 'revenue', name: 'Revenue', color: 'var(--apex-gold)' },
 *     { key: 'orders',  name: 'Orders',  color: 'var(--apex-green)' },
 *   ]}
 *   formatter={(v, n) => n === 'Revenue' ? `$${v.toLocaleString()}` : v}
 * />
 */
export function ApexAreaChart({ data, series, xKey, height = 220, formatter, title, subtitle }) {
  return (
    <div className="apex-card">
      {(title || subtitle) && (
        <div style={{ marginBottom: 20 }}>
          {title && <div style={{ fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.04em', marginBottom: 2 }}>{title}</div>}
          {subtitle && <div style={{ color: 'var(--apex-muted)', fontSize: '0.75rem', fontFamily: "'DM Mono', monospace" }}>{subtitle}</div>}
        </div>
      )}
      <ResponsiveContainer width="100%" height={height}>
        <ReAreaChart data={data} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
          <defs>
            {series.map((s, i) => (
              <linearGradient key={i} id={`apex-grad-${i}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor={s.color} stopOpacity={0.25} />
                <stop offset="95%" stopColor={s.color} stopOpacity={0} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--apex-border)" vertical={false} />
          <XAxis dataKey={xKey} tick={{ fill: 'var(--apex-muted)', fontSize: 11, fontFamily: "'DM Mono'" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: 'var(--apex-muted)', fontSize: 11, fontFamily: "'DM Mono'" }} axisLine={false} tickLine={false} />
          <Tooltip content={<ApexTooltip formatter={formatter} />} />
          {series.map((s, i) => (
            <Area key={i} type="monotone" dataKey={s.key} name={s.name}
              stroke={s.color} strokeWidth={2} fill={`url(#apex-grad-${i})`} dot={false} />
          ))}
        </ReAreaChart>
      </ResponsiveContainer>
    </div>
  );
}

// ── ApexBarChart ───────────────────────────────────────────
/**
 * ApexBarChart — Single or multi-series bar chart.
 *
 * @prop {Array}    data
 * @prop {Array}    series      - [{ key, name, color }]
 * @prop {string}   xKey
 * @prop {number}   [height]
 * @prop {Function} [formatter]
 * @prop {string}   [title]
 * @prop {string}   [subtitle]
 */
export function ApexBarChart({ data, series, xKey, height = 220, formatter, title, subtitle }) {
  return (
    <div className="apex-card">
      {(title || subtitle) && (
        <div style={{ marginBottom: 20 }}>
          {title && <div style={{ fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.04em', marginBottom: 2 }}>{title}</div>}
          {subtitle && <div style={{ color: 'var(--apex-muted)', fontSize: '0.75rem', fontFamily: "'DM Mono', monospace" }}>{subtitle}</div>}
        </div>
      )}
      <ResponsiveContainer width="100%" height={height}>
        <ReBarChart data={data} margin={{ top: 5, right: 5, bottom: 0, left: 0 }} barCategoryGap="35%">
          <CartesianGrid strokeDasharray="3 3" stroke="var(--apex-border)" vertical={false} />
          <XAxis dataKey={xKey} tick={{ fill: 'var(--apex-muted)', fontSize: 11, fontFamily: "'DM Mono'" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: 'var(--apex-muted)', fontSize: 11, fontFamily: "'DM Mono'" }} axisLine={false} tickLine={false} />
          <Tooltip content={<ApexTooltip formatter={formatter} />} cursor={{ fill: 'var(--apex-glow)' }} />
          {series.map((s, i) => (
            <Bar key={i} dataKey={s.key} name={s.name} fill={s.color} radius={[4, 4, 0, 0]} />
          ))}
        </ReBarChart>
      </ResponsiveContainer>
    </div>
  );
}

// ── ApexDonutChart ─────────────────────────────────────────
const DEFAULT_COLORS = ['#f5a623', '#e8813a', '#3ecf8e', '#7a7885', '#ff5a5a', '#60a5fa'];

/**
 * ApexDonutChart — Donut / pie chart with legend.
 *
 * @prop {Array}    data        - [{ name, value }]
 * @prop {number}   [height]
 * @prop {string[]} [colors]    - Slice fill colors
 * @prop {string}   [title]
 * @prop {string}   [subtitle]
 *
 * @example
 * <ApexDonutChart
 *   title="Revenue by Category"
 *   data={[
 *     { name: 'Electronics', value: 38 },
 *     { name: 'Apparel',     value: 27 },
 *   ]}
 * />
 */
export function ApexDonutChart({ data, height = 160, colors = DEFAULT_COLORS, title, subtitle }) {
  return (
    <div className="apex-card" style={{ display: 'flex', flexDirection: 'column' }}>
      {(title || subtitle) && (
        <div style={{ marginBottom: 16 }}>
          {title && <div style={{ fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.04em', marginBottom: 2 }}>{title}</div>}
          {subtitle && <div style={{ color: 'var(--apex-muted)', fontSize: '0.75rem', fontFamily: "'DM Mono', monospace" }}>{subtitle}</div>}
        </div>
      )}
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={45} outerRadius={72} paddingAngle={3} dataKey="value">
            {data.map((_, i) => <Cell key={i} fill={colors[i % colors.length]} />)}
          </Pie>
          <Tooltip
            formatter={(v) => `${v}%`}
            contentStyle={{
              background: 'var(--apex-surface)',
              border: '1px solid var(--apex-border)',
              borderRadius: 8,
              fontFamily: "'DM Mono', monospace",
              fontSize: 11,
            }}
          />
        </PieChart>
      </ResponsiveContainer>
      {/* Legend */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 12px', marginTop: 8 }}>
        {data.map((d, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.75rem' }}>
            <div style={{ width: 8, height: 8, borderRadius: 2, background: colors[i % colors.length], flexShrink: 0 }} />
            <span style={{ color: 'var(--apex-muted)' }}>{d.name}</span>
            <span style={{ marginLeft: 'auto', fontFamily: "'DM Mono', monospace", fontWeight: 500 }}>{d.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
