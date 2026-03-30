"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// ── DATA ─────────────────────────────────────────────────────
const revenueData = [
  { m: "Aug", rev: 42000, orders: 310 },
  { m: "Sep", rev: 55000, orders: 398 },
  { m: "Oct", rev: 49000, orders: 352 },
  { m: "Nov", rev: 78000, orders: 601 },
  { m: "Dec", rev: 96000, orders: 740 },
  { m: "Jan", rev: 61000, orders: 445 },
  { m: "Feb", rev: 72000, orders: 521 },
  { m: "Mar", rev: 88000, orders: 634 },
];
const catData = [
  { name: "Electronics", value: 38 },
  { name: "Apparel", value: 27 },
  { name: "Home & Garden", value: 18 },
  { name: "Sports", value: 17 },
];
const products = [
  {
    name: "ProMax Wireless Earbuds",
    units: 1240,
    revenue: 62000,
    growth: "+18%",
    up: true,
  },
  {
    name: "Urban Sneaker Pack",
    units: 984,
    revenue: 49200,
    growth: "+11%",
    up: true,
  },
  {
    name: "Smart Desk Lamp X3",
    units: 762,
    revenue: 30480,
    growth: "-3%",
    up: false,
  },
  {
    name: "Fitness Tracker Band",
    units: 641,
    revenue: 25640,
    growth: "+24%",
    up: true,
  },
  {
    name: "Ceramic Pour-Over Set",
    units: 528,
    revenue: 21120,
    growth: "+7%",
    up: true,
  },
];
const ICONS = ["📦", "📱", "👟", "💡", "🏃"];

// ── THEME ─────────────────────────────────────────────────────
const DARK = {
  bg: "#0e0e10",
  surface: "#16161a",
  surface2: "#1e1e24",
  border: "rgba(255,255,255,0.07)",
  text: "#f0ede8",
  muted: "#7a7885",
  gold: "#f5a623",
  gold2: "#e8813a",
  green: "#3ecf8e",
  red: "#ff5a5a",
  glow: "rgba(245,166,35,0.15)",
  pie: ["#f5a623", "#e8813a", "#3ecf8e", "#7a7885"],
};
const LIGHT = {
  bg: "#f5f3ef",
  surface: "#ffffff",
  surface2: "#efefeb",
  border: "rgba(0,0,0,0.08)",
  text: "#1a1a1e",
  muted: "#8a8794",
  gold: "#d4880a",
  gold2: "#c26b1e",
  green: "#1a9e63",
  red: "#e03e3e",
  glow: "rgba(212,136,10,0.12)",
  pie: ["#d4880a", "#c26b1e", "#1a9e63", "#aaa8b8"],
};

// ── ANIMATED NUMBER ───────────────────────────────────────────
function useAnimated(target, duration = 900) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const start = Date.now();
    const end = parseFloat(String(target).replace(/[^0-9.]/g, ""));
    const t = setInterval(() => {
      const p = Math.min((Date.now() - start) / duration, 1);
      setVal(Math.floor((1 - Math.pow(1 - p, 3)) * end));
      if (p === 1) clearInterval(t);
    }, 16);
    return () => clearInterval(t);
  }, [target]);
  return val;
}

// ── SHARED STYLES ─────────────────────────────────────────────
const card = (T) => ({
  background: T.surface,
  border: `1px solid ${T.border}`,
  borderRadius: 16,
  padding: 24,
  transition: "border-color .2s, box-shadow .2s",
});

// ── KPI CARD ──────────────────────────────────────────────────
function KpiCard({
  label,
  value,
  prefix = "",
  suffix = "",
  badge,
  up,
  sublabel,
  icon,
  delay = 0,
  T,
}) {
  const animated = useAnimated(value);
  const fmt = animated >= 1000 ? animated.toLocaleString() : animated;
  return (
    <div
      style={{
        ...card(T),
        display: "flex",
        flexDirection: "column",
        gap: 12,
        animation: `fadeUp .55s ${delay}ms cubic-bezier(.22,1,.36,1) both`,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontSize: ".72rem",
            fontWeight: 600,
            letterSpacing: ".12em",
            textTransform: "uppercase",
            color: T.muted,
          }}
        >
          {label}
        </span>
        {icon && (
          <span
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              background: T.glow,
              border: `1px solid ${T.gold}44`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 14,
            }}
          >
            {icon}
          </span>
        )}
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
        <span
          style={{
            fontFamily: "monospace",
            fontSize: "2rem",
            fontWeight: 500,
            letterSpacing: "-.02em",
            lineHeight: 1,
            color: T.text,
          }}
        >
          {prefix}
          {fmt}
          {suffix}
        </span>
        {badge && (
          <span
            style={{
              background: up ? `${T.green}22` : `${T.red}22`,
              color: up ? T.green : T.red,
              border: `1px solid ${up ? T.green : T.red}44`,
              borderRadius: 6,
              padding: "2px 8px",
              fontSize: ".72rem",
              fontFamily: "monospace",
              marginBottom: 4,
            }}
          >
            {badge}
          </span>
        )}
      </div>
      {sublabel && (
        <span style={{ fontSize: ".75rem", color: T.muted }}>{sublabel}</span>
      )}
    </div>
  );
}

// ── TOOLTIP ───────────────────────────────────────────────────
function ApexTooltip({ active, payload, label, T }) {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderRadius: 10,
        padding: "10px 14px",
        fontFamily: "monospace",
        fontSize: ".78rem",
      }}
    >
      <div style={{ color: T.muted, marginBottom: 4 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color }}>
          {p.name}:{" "}
          {p.name === "Revenue" ? "$" + p.value.toLocaleString() : p.value}
        </div>
      ))}
    </div>
  );
}

// ── AREA CHART ────────────────────────────────────────────────
function AreaChartCard({ T }) {
  return (
    <div style={card(T)}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <div>
          <div
            style={{
              fontWeight: 700,
              fontSize: ".9rem",
              letterSpacing: ".04em",
              marginBottom: 2,
              color: T.text,
            }}
          >
            REVENUE TREND
          </div>
          <div
            style={{
              color: T.muted,
              fontSize: ".75rem",
              fontFamily: "monospace",
            }}
          >
            Aug 2025 – Mar 2026
          </div>
        </div>
        <div
          style={{
            display: "flex",
            gap: 16,
            fontSize: ".72rem",
            color: T.muted,
          }}
        >
          <span>
            — <span style={{ color: T.gold }}>Revenue</span>
          </span>
          <span>
            — <span style={{ color: T.green }}>Orders</span>
          </span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={210}>
        <AreaChart
          data={revenueData}
          margin={{ top: 5, right: 5, bottom: 0, left: 0 }}
        >
          <defs>
            <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={T.gold} stopOpacity={0.25} />
              <stop offset="95%" stopColor={T.gold} stopOpacity={0} />
            </linearGradient>
            <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={T.green} stopOpacity={0.2} />
              <stop offset="95%" stopColor={T.green} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke={T.border}
            vertical={false}
          />
          <XAxis
            dataKey="m"
            tick={{ fill: T.muted, fontSize: 11, fontFamily: "monospace" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: T.muted, fontSize: 11, fontFamily: "monospace" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => "$" + (v / 1000).toFixed(0) + "k"}
          />
          <Tooltip content={<ApexTooltip T={T} />} />
          <Area
            type="monotone"
            dataKey="rev"
            name="Revenue"
            stroke={T.gold}
            strokeWidth={2}
            fill="url(#g1)"
            dot={false}
          />
          <Area
            type="monotone"
            dataKey="orders"
            name="Orders"
            stroke={T.green}
            strokeWidth={2}
            fill="url(#g2)"
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

// ── DONUT CHART ───────────────────────────────────────────────
function DonutChartCard({ T }) {
  return (
    <div style={{ ...card(T), display: "flex", flexDirection: "column" }}>
      <div
        style={{
          fontWeight: 700,
          fontSize: ".9rem",
          letterSpacing: ".04em",
          marginBottom: 4,
          color: T.text,
        }}
      >
        REVENUE BY CATEGORY
      </div>
      <div
        style={{
          color: T.muted,
          fontSize: ".75rem",
          fontFamily: "monospace",
          marginBottom: 12,
        }}
      >
        This month
      </div>
      <ResponsiveContainer width="100%" height={160}>
        <PieChart>
          <Pie
            data={catData}
            cx="50%"
            cy="50%"
            innerRadius={42}
            outerRadius={68}
            paddingAngle={3}
            dataKey="value"
          >
            {catData.map((_, i) => (
              <Cell key={i} fill={T.pie[i]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(v) => v + "%"}
            contentStyle={{
              background: T.surface,
              border: `1px solid ${T.border}`,
              borderRadius: 8,
              fontFamily: "monospace",
              fontSize: 11,
            }}
          />
        </PieChart>
      </ResponsiveContainer>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "8px 12px",
          marginTop: 8,
        }}
      >
        {catData.map((d, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontSize: ".75rem",
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: 2,
                background: T.pie[i],
                flexShrink: 0,
              }}
            />
            <span style={{ color: T.muted }}>{d.name}</span>
            <span
              style={{
                marginLeft: "auto",
                fontFamily: "monospace",
                fontWeight: 500,
                color: T.text,
              }}
            >
              {d.value}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── AI PANEL ──────────────────────────────────────────────────
function AiPanel({ T }) {
  const [insight, setInsight] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const generate = async () => {
    setLoading(true);
    setInsight("");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [
            {
              role: "user",
              content:
                "You are an e-commerce analytics AI. Given: Revenue $88k (+18% MoM), Orders 634 (+12%), Conversion 3.8%, AOV $138.80, Top: ProMax Earbuds, Declining: Desk Lamp X3, Electronics 38% of revenue. Give 3 sharp actionable insights in 3-4 sentences total. Plain text, no bullets.",
            },
          ],
        }),
      });
      const data = await res.json();
      setInsight(
        data.content?.find((b) => b.type === "text")?.text || "No response.",
      );
      setDone(true);
    } catch {
      setInsight("Add your Anthropic API key to enable live AI insights.");
    }
    setLoading(false);
  };

  return (
    <div
      style={{
        background: `linear-gradient(135deg, ${T.surface} 0%, ${T.surface2} 100%)`,
        border: `1px solid ${T.border}`,
        borderLeft: `3px solid ${T.gold}`,
        borderRadius: 16,
        padding: 24,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: 200,
          height: 200,
          background: `radial-gradient(circle, ${T.glow} 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              background: T.glow,
              border: `1px solid ${T.gold}55`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 14,
            }}
          >
            ✦
          </div>
          <span
            style={{
              fontWeight: 700,
              fontSize: ".9rem",
              letterSpacing: ".05em",
              color: T.text,
            }}
          >
            AI INTELLIGENCE
          </span>
          <span
            style={{
              background: `${T.gold}22`,
              color: T.gold,
              border: `1px solid ${T.gold}44`,
              borderRadius: 20,
              padding: "3px 10px",
              fontSize: ".7rem",
              fontWeight: 700,
              letterSpacing: ".08em",
            }}
          >
            CLAUDE AI
          </span>
        </div>
        <button
          onClick={generate}
          disabled={loading}
          style={{
            background: loading
              ? T.surface2
              : `linear-gradient(135deg, ${T.gold2}, ${T.gold})`,
            color: loading ? T.muted : "#0e0e10",
            border: "none",
            borderRadius: 8,
            padding: "8px 16px",
            fontWeight: 700,
            fontSize: ".78rem",
            letterSpacing: ".08em",
            cursor: loading ? "not-allowed" : "pointer",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          {loading ? "ANALYSING..." : done ? "↻ REFRESH" : "⚡ GENERATE"}
        </button>
      </div>
      {!insight && !loading && (
        <div
          style={{
            padding: "12px 0",
            color: T.muted,
            fontSize: ".85rem",
            lineHeight: 1.6,
          }}
        >
          Click <strong style={{ color: T.gold }}>⚡ GENERATE</strong> to get
          AI-powered insights from your dashboard data.
        </div>
      )}
      {loading && (
        <div style={{ padding: "12px 0", color: T.muted, fontSize: ".82rem" }}>
          Analysing your sales data...
        </div>
      )}
      {insight && !loading && (
        <div
          style={{
            fontSize: ".88rem",
            lineHeight: 1.75,
            color: T.text,
            fontFamily: "monospace",
            fontWeight: 300,
            whiteSpace: "pre-wrap",
          }}
        >
          {insight}
        </div>
      )}
    </div>
  );
}

// ── DATA TABLE ────────────────────────────────────────────────
function DataTable({ T }) {
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState("asc");

  const handleSort = (k) => {
    if (sortKey === k) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(k);
      setSortDir("asc");
    }
  };

  const rows = useMemo(() => {
    let r = products.filter(
      (p) => !query || p.name.toLowerCase().includes(query.toLowerCase()),
    );
    if (sortKey)
      r = [...r].sort((a, b) => {
        const cmp =
          typeof a[sortKey] === "number"
            ? a[sortKey] - b[sortKey]
            : String(a[sortKey]).localeCompare(String(b[sortKey]));
        return sortDir === "asc" ? cmp : -cmp;
      });
    return r;
  }, [query, sortKey, sortDir]);

  const cols = [
    { key: "name", label: "Product", w: "2fr" },
    { key: "units", label: "Units", w: "1.2fr" },
    { key: "revenue", label: "Revenue", w: "1fr" },
    { key: "growth", label: "Growth", w: "0.8fr" },
  ];
  const grid = cols.map((c) => c.w).join(" ");

  return (
    <div style={card(T)}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <div>
          <div
            style={{
              fontWeight: 700,
              fontSize: ".9rem",
              letterSpacing: ".04em",
              marginBottom: 2,
              color: T.text,
            }}
          >
            TOP PRODUCTS
          </div>
          <div
            style={{
              color: T.muted,
              fontSize: ".75rem",
              fontFamily: "monospace",
            }}
          >
            By units sold · March 2026
          </div>
        </div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search..."
          style={{
            background: T.surface2,
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            padding: "6px 12px",
            color: T.text,
            fontFamily: "monospace",
            fontSize: ".78rem",
            outline: "none",
            width: 160,
          }}
        />
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: grid,
          gap: 16,
          paddingBottom: 10,
          borderBottom: `1px solid ${T.border}`,
          marginBottom: 4,
        }}
      >
        {cols.map((c) => (
          <div
            key={c.key}
            onClick={() => handleSort(c.key)}
            style={{
              fontSize: ".72rem",
              fontWeight: 600,
              letterSpacing: ".1em",
              textTransform: "uppercase",
              color: sortKey === c.key ? T.gold : T.muted,
              cursor: "pointer",
              userSelect: "none",
              display: "flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            {c.label}
            {sortKey === c.key && <span>{sortDir === "asc" ? "↑" : "↓"}</span>}
          </div>
        ))}
      </div>
      {rows.map((p, i) => (
        <div
          key={i}
          style={{
            display: "grid",
            gridTemplateColumns: grid,
            gap: 16,
            padding: "12px 0",
            borderBottom:
              i < rows.length - 1 ? `1px solid ${T.border}` : "none",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: `hsl(${30 + i * 25},60%,${T === DARK ? 20 : 88}%)`,
                border: `1px solid ${T.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 13,
                flexShrink: 0,
              }}
            >
              {ICONS[i]}
            </div>
            <span
              style={{ fontWeight: 600, fontSize: ".82rem", color: T.text }}
            >
              {p.name}
            </span>
          </div>
          <div>
            <div
              style={{
                fontFamily: "monospace",
                fontSize: ".82rem",
                marginBottom: 4,
                color: T.text,
              }}
            >
              {p.units.toLocaleString()}
            </div>
            <div
              style={{
                height: 4,
                borderRadius: 2,
                background: T.surface2,
                overflow: "hidden",
                width: 80,
              }}
            >
              <div
                style={{
                  height: "100%",
                  borderRadius: 2,
                  width: ((p.units / 1240) * 100).toFixed(0) + "%",
                  background: `linear-gradient(90deg,${T.gold2},${T.gold})`,
                }}
              />
            </div>
          </div>
          <span
            style={{
              fontFamily: "monospace",
              fontSize: ".82rem",
              color: T.text,
            }}
          >
            ${p.revenue.toLocaleString()}
          </span>
          <span
            style={{
              background: p.up ? `${T.green}22` : `${T.red}22`,
              color: p.up ? T.green : T.red,
              border: `1px solid ${p.up ? T.green : T.red}44`,
              borderRadius: 6,
              padding: "2px 8px",
              fontSize: ".72rem",
              fontFamily: "monospace",
              display: "inline-block",
            }}
          >
            {p.growth}
          </span>
        </div>
      ))}
    </div>
  );
}

// ── APP ───────────────────────────────────────────────────────
export default function App() {
  const [dark, setDark] = useState(true);
  const [nav, setNav] = useState("Overview");
  const T = dark ? DARK : LIGHT;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: T.bg,
        fontFamily: "system-ui, sans-serif",
        transition: "background .3s",
      }}
    >
      <style>{`
        @keyframes fadeUp { from { opacity:0; transform:translateY(16px) } to { opacity:1; transform:translateY(0) } }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: ${T.gold}; border-radius: 2px; }
      `}</style>

      {/* NAV */}
      <nav
        style={{
          borderBottom: `1px solid ${T.border}`,
          padding: "0 32px",
          height: 60,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "sticky",
          top: 0,
          background: T.bg,
          zIndex: 50,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div
            style={{
              width: 28,
              height: 28,
              background: `linear-gradient(135deg,${T.gold2},${T.gold})`,
              borderRadius: 7,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 13,
              fontWeight: 800,
              color: "#0e0e10",
            }}
          >
            A
          </div>
          <span
            style={{
              fontWeight: 800,
              fontSize: "1rem",
              letterSpacing: ".08em",
              color: T.text,
            }}
          >
            APEX
          </span>
          <span
            style={{
              background: `${T.gold}22`,
              color: T.gold,
              border: `1px solid ${T.gold}44`,
              borderRadius: 20,
              padding: "3px 10px",
              fontSize: ".68rem",
              fontWeight: 700,
              letterSpacing: ".1em",
              marginLeft: 4,
            }}
          >
            UI LIBRARY
          </span>
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          {["Overview", "Components", "Docs"].map((n) =>
            n === "Overview" ? (
              <button
                key={n}
                onClick={() => setNav(n)}
                style={{
                  padding: "8px 16px",
                  borderRadius: 8,
                  border: "none",
                  background: nav === n ? T.glow : "transparent",
                  color: nav === n ? T.gold : T.muted,
                  fontWeight: 600,
                  fontSize: ".82rem",
                  letterSpacing: ".04em",
                  cursor: "pointer",
                }}
              >
                {n}
              </button>
            ) : n === "Components" ? (
              <Link
                key={n}
                href="/components"
                style={{
                  padding: "8px 16px",
                  borderRadius: 8,
                  border: "none",
                  background: "transparent",
                  color: T.muted,
                  fontWeight: 600,
                  fontSize: ".82rem",
                  letterSpacing: ".04em",
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {n}
              </Link>
            ) : (
              <Link
                key={n}
                href="/docs"
                style={{
                  padding: "8px 16px",
                  borderRadius: 8,
                  border: "none",
                  background: "transparent",
                  color: T.muted,
                  fontWeight: 600,
                  fontSize: ".82rem",
                  letterSpacing: ".04em",
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {n}
              </Link>
            ),
          )}
        </div>
        <button
          onClick={() => setDark((d) => !d)}
          style={{
            background: T.surface2,
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            padding: "6px 14px",
            color: T.muted,
            fontWeight: 600,
            fontSize: ".78rem",
            cursor: "pointer",
          }}
        >
          {dark ? "☀ Light" : "☽ Dark"}
        </button>
      </nav>

      {/* MAIN */}
      <main style={{ padding: 32, maxWidth: 1400, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 32, animation: "fadeUp .5s both" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <div>
              <h1
                style={{
                  fontSize: "1.75rem",
                  fontWeight: 800,
                  letterSpacing: "-.02em",
                  marginBottom: 4,
                  color: T.text,
                }}
              >
                Sales Overview
              </h1>
              <p style={{ color: T.muted, fontSize: ".85rem" }}>
                Last 30 days · March 2026 ·{" "}
                <span style={{ color: T.green }}>● Live</span>
              </p>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <span
                style={{
                  background: `${T.green}18`,
                  color: T.green,
                  border: `1px solid ${T.green}33`,
                  borderRadius: 20,
                  padding: "4px 12px",
                  fontSize: ".72rem",
                  fontWeight: 700,
                }}
              >
                Q1 Target 92%
              </span>
              <span
                style={{
                  background: `${T.gold}18`,
                  color: T.gold,
                  border: `1px solid ${T.gold}33`,
                  borderRadius: 20,
                  padding: "4px 12px",
                  fontSize: ".72rem",
                  fontWeight: 700,
                }}
              >
                ↑ Peak Season
              </span>
            </div>
          </div>
        </div>

        {/* KPIs */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: 16,
            marginBottom: 24,
          }}
        >
          <KpiCard
            label="Total Revenue"
            value={88000}
            prefix="$"
            badge="+18%"
            up
            sublabel="vs $74,500 last month"
            icon="💰"
            delay={0}
            T={T}
          />
          <KpiCard
            label="Total Orders"
            value={634}
            badge="+12%"
            up
            sublabel="3.8% conversion rate"
            icon="📦"
            delay={80}
            T={T}
          />
          <KpiCard
            label="Avg Order Value"
            value={138}
            prefix="$"
            suffix=".80"
            badge="+5%"
            up
            sublabel="↑ upsell working"
            icon="🛒"
            delay={160}
            T={T}
          />
          <KpiCard
            label="Refund Rate"
            value={2}
            suffix=".1%"
            badge="-0.3%"
            up
            sublabel="Industry avg: 3.5%"
            icon="↩"
            delay={240}
            T={T}
          />
        </div>

        {/* Charts */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: 16,
            marginBottom: 24,
          }}
        >
          <AreaChartCard T={T} />
          <DonutChartCard T={T} />
        </div>

        {/* AI Panel */}
        <div style={{ marginBottom: 24 }}>
          <AiPanel T={T} />
        </div>

        {/* Table */}
        <DataTable T={T} />
      </main>

      <footer
        style={{
          borderTop: `1px solid ${T.border}`,
          padding: "16px 32px",
          display: "flex",
          justifyContent: "space-between",
          marginTop: 32,
        }}
      >
        <span
          style={{
            fontSize: ".72rem",
            color: T.muted,
            fontFamily: "monospace",
          }}
        >
          APEX UI · React + Recharts + Claude AI
        </span>
        <span
          style={{
            fontSize: ".72rem",
            color: T.muted,
            fontFamily: "monospace",
          }}
        >
          © 2026
        </span>
      </footer>
    </div>
  );
}
