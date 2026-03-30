"use client";

import { useState } from "react";
import Link from "next/link";

export default function ComponentsPage() {
  const [selectedComponent, setSelectedComponent] = useState("KPI");
  const [dark, setDark] = useState(true);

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
  };

  const T = dark ? DARK : LIGHT;

  const card = {
    background: T.surface,
    border: `1px solid ${T.border}`,
    borderRadius: 16,
    padding: 24,
    transition: "border-color .2s, box-shadow .2s",
  };

  const components = {
    KPI: {
      name: "KPI Cards",
      description:
        "Display key performance indicators with animated numbers and trend badges.",
      code: `<KpiCard
  label="Total Revenue"
  value={88000}
  prefix="$"
  badge="+18%"
  icon="💰"
/>`,
      features: [
        "Animated numbers",
        "Trend badges",
        "Custom icons",
        "Support for prefixes/suffixes",
      ],
    },
    Charts: {
      name: "Charts",
      description:
        "Area charts, bar charts, and donut charts powered by Recharts.",
      code: `<AreaChart
  data={revenueData}
  series={[
    { key: "revenue", name: "Revenue" },
    { key: "orders", name: "Orders" }
  ]}
/>`,
      features: [
        "Multiple series support",
        "Responsive design",
        "Custom tooltips",
        "Gradient fills",
      ],
    },
    Tables: {
      name: "Data Tables",
      description:
        "Sortable, searchable tables with progress bars and trend indicators.",
      code: `<ApexTable
  columns={tableColumns}
  rows={products}
  searchable
  sortable
/>`,
      features: [
        "Sorting & filtering",
        "Search across rows",
        "Progress indicators",
        "Badge support",
      ],
    },
    AI: {
      name: "AI Intelligence",
      description: "AI-powered insights panel with Claude API integration.",
      code: `<AiInsightPanel
  data={dashboardData}
  apiKey={process.env.ANTHROPIC_API_KEY}
/>`,
      features: [
        "Claude API integration",
        "Real-time analysis",
        "Streaming responses",
        "Error handling",
      ],
    },
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: T.bg,
        fontFamily: "system-ui, sans-serif",
        transition: "background .3s",
      }}
    >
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
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          <Link
            href="/"
            style={{
              padding: "8px 16px",
              borderRadius: 8,
              border: "none",
              background: "transparent",
              color: T.muted,
              fontWeight: 600,
              fontSize: ".82rem",
              letterSpacing: ".04em",
              cursor: "pointer",
              textDecoration: "none",
            }}
          >
            Overview
          </Link>
          <div
            style={{
              padding: "8px 16px",
              borderRadius: 8,
              border: "none",
              background: T.glow,
              color: T.gold,
              fontWeight: 600,
              fontSize: ".82rem",
              letterSpacing: ".04em",
            }}
          >
            Components
          </div>
          <Link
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
              cursor: "pointer",
              textDecoration: "none",
            }}
          >
            Docs
          </Link>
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

      <main style={{ padding: 32, maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ marginBottom: 32 }}>
          <h1
            style={{
              fontSize: "1.75rem",
              fontWeight: 800,
              letterSpacing: "-.02em",
              marginBottom: 4,
              color: T.text,
            }}
          >
            Components
          </h1>
          <p style={{ color: T.muted, fontSize: ".85rem" }}>
            Explore all APEX UI components and their usage
          </p>
        </div>

        <div
          style={{ display: "grid", gridTemplateColumns: "250px 1fr", gap: 24 }}
        >
          {/* Sidebar */}
          <div>
            {Object.entries(components).map(([key, comp]) => (
              <button
                key={key}
                onClick={() => setSelectedComponent(key)}
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  marginBottom: 8,
                  borderRadius: 8,
                  border: `1px solid ${T.border}`,
                  background:
                    selectedComponent === key ? T.surface2 : "transparent",
                  color: selectedComponent === key ? T.gold : T.text,
                  fontWeight: 600,
                  fontSize: ".82rem",
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "all .2s",
                }}
              >
                {comp.name}
              </button>
            ))}
          </div>

          {/* Main content */}
          <div style={card}>
            <div style={{ marginBottom: 24 }}>
              <h2
                style={{
                  fontSize: "1.25rem",
                  fontWeight: 700,
                  marginBottom: 8,
                  color: T.text,
                }}
              >
                {components[selectedComponent].name}
              </h2>
              <p style={{ color: T.muted, fontSize: ".9rem", lineHeight: 1.6 }}>
                {components[selectedComponent].description}
              </p>
            </div>

            <div style={{ marginBottom: 24 }}>
              <h3
                style={{
                  fontSize: ".9rem",
                  fontWeight: 700,
                  letterSpacing: ".05em",
                  marginBottom: 12,
                  color: T.text,
                  textTransform: "uppercase",
                }}
              >
                Usage
              </h3>
              <pre
                style={{
                  background: T.surface2,
                  border: `1px solid ${T.border}`,
                  borderRadius: 8,
                  padding: 16,
                  overflowX: "auto",
                  fontFamily: "monospace",
                  fontSize: ".78rem",
                  color: T.text,
                  lineHeight: 1.5,
                }}
              >
                {components[selectedComponent].code}
              </pre>
            </div>

            <div>
              <h3
                style={{
                  fontSize: ".9rem",
                  fontWeight: 700,
                  letterSpacing: ".05em",
                  marginBottom: 12,
                  color: T.text,
                  textTransform: "uppercase",
                }}
              >
                Features
              </h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 12,
                }}
              >
                {components[selectedComponent].features.map((feature, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      fontSize: ".85rem",
                      color: T.text,
                    }}
                  >
                    <div
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: T.gold,
                        flexShrink: 0,
                      }}
                    />
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
