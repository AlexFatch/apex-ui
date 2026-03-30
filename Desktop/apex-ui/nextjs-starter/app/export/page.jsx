"use client";

import { useState } from "react";
import Link from "next/link";
import { exportToPDF, downloadCSV } from "@/lib/export";

export default function ExportPage() {
  const [dark, setDark] = useState(true);
  const [exportType, setExportType] = useState("pdf");
  const [selectedReports, setSelectedReports] = useState([]);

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
    padding: 32,
    marginBottom: 24,
  };

  const handleExport = async () => {
    try {
      if (exportType === "pdf") {
        const result = await exportToPDF("dashboard", "apex-dashboard.pdf");
        if (result.success) {
          alert("Dashboard exported to PDF!");
        } else {
          alert("Error: " + result.error);
        }
      } else if (exportType === "csv") {
        // Mock data - in real app, fetch from API
        const mockData = [
          {
            date: "2026-03-01",
            product: "ProMax Earbuds",
            units: 120,
            revenue: 6000,
          },
          {
            date: "2026-03-02",
            product: "Urban Sneaker",
            units: 95,
            revenue: 4750,
          },
        ];
        const result = downloadCSV(mockData, "apex-sales-data.csv");
        if (result.success) {
          alert("Data exported to CSV!");
        }
      }
    } catch (error) {
      alert("Export failed: " + error.message);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: T.bg,
        fontFamily: "system-ui, sans-serif",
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
              background: "transparent",
              color: T.muted,
              fontWeight: 600,
              fontSize: ".82rem",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
            }}
          >
            Overview
          </Link>
          <Link
            href="/components"
            style={{
              padding: "8px 16px",
              borderRadius: 8,
              background: "transparent",
              color: T.muted,
              fontWeight: 600,
              fontSize: ".82rem",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
            }}
          >
            Components
          </Link>
          <Link
            href="/docs"
            style={{
              padding: "8px 16px",
              borderRadius: 8,
              background: "transparent",
              color: T.muted,
              fontWeight: 600,
              fontSize: ".82rem",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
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

      <main style={{ padding: 32, maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ marginBottom: 32 }}>
          <h1
            style={{
              fontSize: "1.75rem",
              fontWeight: 800,
              marginBottom: 4,
              color: T.text,
            }}
          >
            Export & Reports
          </h1>
          <p style={{ color: T.muted, fontSize: ".85rem" }}>
            Export your dashboards and data in multiple formats
          </p>
        </div>

        {/* Export Options */}
        <div style={card}>
          <h2
            style={{
              fontSize: "1.25rem",
              fontWeight: 700,
              marginBottom: 20,
              color: T.text,
            }}
          >
            📥 Export Dashboard
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
              marginBottom: 24,
            }}
          >
            {[
              {
                id: "pdf",
                icon: "📄",
                label: "PDF",
                desc: "Export as PDF document",
              },
              {
                id: "csv",
                icon: "📊",
                label: "CSV",
                desc: "Export as spreadsheet",
              },
            ].map((option) => (
              <button
                key={option.id}
                onClick={() => setExportType(option.id)}
                style={{
                  padding: 20,
                  borderRadius: 12,
                  border: `1px solid ${exportType === option.id ? T.gold : T.border}`,
                  background:
                    exportType === option.id ? `${T.gold}11` : T.surface2,
                  color: T.text,
                  cursor: "pointer",
                  transition: "all .2s",
                  textAlign: "left",
                }}
              >
                <div style={{ fontSize: "1.75rem", marginBottom: 8 }}>
                  {option.icon}
                </div>
                <div style={{ fontWeight: 600, marginBottom: 4 }}>
                  {option.label}
                </div>
                <div style={{ fontSize: ".8rem", color: T.muted }}>
                  {option.desc}
                </div>
              </button>
            ))}
          </div>

          <button
            onClick={handleExport}
            style={{
              width: "100%",
              padding: "12px 16px",
              borderRadius: 8,
              border: "none",
              background: `linear-gradient(135deg, ${T.gold2}, ${T.gold})`,
              color: "#0e0e10",
              fontWeight: 700,
              fontSize: ".9rem",
              cursor: "pointer",
            }}
          >
            ⬇ Export Now
          </button>
        </div>

        {/* Scheduled Reports */}
        <div style={card}>
          <h2
            style={{
              fontSize: "1.25rem",
              fontWeight: 700,
              marginBottom: 20,
              color: T.text,
            }}
          >
            📅 Scheduled Reports
          </h2>
          <p style={{ color: T.muted, marginBottom: 16, fontSize: ".9rem" }}>
            Set up automated reports to be sent on a schedule
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 16,
            }}
          >
            {["Daily", "Weekly", "Monthly"].map((freq) => (
              <div
                key={freq}
                style={{
                  border: `1px solid ${T.border}`,
                  borderRadius: 12,
                  padding: 16,
                }}
              >
                <div
                  style={{ fontWeight: 600, marginBottom: 8, color: T.text }}
                >
                  {freq} Reports
                </div>
                <button
                  style={{
                    width: "100%",
                    padding: "8px 12px",
                    borderRadius: 6,
                    border: `1px solid ${T.border}`,
                    background: T.surface2,
                    color: T.muted,
                    cursor: "pointer",
                    fontSize: ".8rem",
                  }}
                >
                  + Schedule
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Features */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 16,
          }}
        >
          {[
            {
              icon: "🔄",
              title: "Auto-Send",
              desc: "Reports sent automatically on schedule",
            },
            {
              icon: "📧",
              title: "Email Delivery",
              desc: "Send to team members via email",
            },
            {
              icon: "📈",
              title: "Custom Filters",
              desc: "Include only the data you need",
            },
          ].map((feature, i) => (
            <div key={i} style={card}>
              <div style={{ fontSize: "2rem", marginBottom: 12 }}>
                {feature.icon}
              </div>
              <div style={{ fontWeight: 600, marginBottom: 4, color: T.text }}>
                {feature.title}
              </div>
              <div style={{ fontSize: ".8rem", color: T.muted }}>
                {feature.desc}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
