"use client";

import { useState } from "react";
import Link from "next/link";

export default function DocsPage() {
  const [dark, setDark] = useState(true);
  const [uploadedData, setUploadedData] = useState(null);
  const [fileName, setFileName] = useState("");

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
    marginBottom: 24,
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const csv = event.target.result;
        const lines = csv.split("\n");
        const headers = lines[0].split(",");
        const data = lines
          .slice(1)
          .filter((l) => l.trim())
          .map((line) => {
            const values = line.split(",");
            const row = {};
            headers.forEach((h, i) => {
              row[h.trim()] = values[i]?.trim();
            });
            return row;
          });
        setUploadedData(data);
      } catch (err) {
        alert("Error parsing file: " + err.message);
      }
    };
    reader.readAsText(file);
  };

  const downloadSampleData = () => {
    const sampleData = [
      ["Date", "Product", "Units", "Revenue", "Category"],
      ["2026-03-01", "ProMax Earbuds", "120", "6000", "Electronics"],
      ["2026-03-02", "Urban Sneaker", "95", "4750", "Apparel"],
      ["2026-03-03", "Smart Lamp", "45", "1800", "Home & Garden"],
      ["2026-03-04", "Fitness Tracker", "78", "3120", "Electronics"],
      ["2026-03-05", "Pour-Over Set", "62", "2480", "Home & Garden"],
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([sampleData], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sample-sales-data.csv";
    a.click();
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
          <Link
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
              cursor: "pointer",
              textDecoration: "none",
            }}
          >
            Components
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
            Docs
          </div>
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
              letterSpacing: "-.02em",
              marginBottom: 4,
              color: T.text,
            }}
          >
            Documentation & Data Upload
          </h1>
          <p style={{ color: T.muted, fontSize: ".85rem" }}>
            Upload your sales data and download sample data templates
          </p>
        </div>

        {/* Upload section */}
        <div style={card}>
          <div style={{ marginBottom: 20 }}>
            <h2
              style={{
                fontSize: "1.25rem",
                fontWeight: 700,
                marginBottom: 4,
                color: T.text,
              }}
            >
              📤 Upload Sales Data
            </h2>
            <p style={{ color: T.muted, fontSize: ".9rem" }}>
              Import your sales data in CSV format
            </p>
          </div>

          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}
          >
            <div
              style={{
                border: `2px dashed ${T.border}`,
                borderRadius: 12,
                padding: 32,
                textAlign: "center",
                cursor: "pointer",
                transition: "all .2s",
                background: T.surface2,
              }}
            >
              <input
                type="file"
                accept=".csv"
                onChange={handleFileUpload}
                style={{ display: "none" }}
                id="csvUpload"
              />
              <label
                htmlFor="csvUpload"
                style={{ cursor: "pointer", display: "block" }}
              >
                <div style={{ fontSize: "2rem", marginBottom: 12 }}>📁</div>
                <div
                  style={{
                    fontSize: ".9rem",
                    fontWeight: 600,
                    marginBottom: 4,
                    color: T.text,
                  }}
                >
                  Choose a CSV file
                </div>
                <div style={{ fontSize: ".75rem", color: T.muted }}>
                  or drag and drop
                </div>
              </label>
            </div>

            <div>
              <button
                onClick={downloadSampleData}
                style={{
                  width: "100%",
                  padding: 32,
                  borderRadius: 12,
                  border: `1px solid ${T.border}`,
                  background: T.surface2,
                  color: T.gold,
                  fontWeight: 600,
                  fontSize: ".9rem",
                  cursor: "pointer",
                  transition: "all .2s",
                }}
              >
                <div style={{ fontSize: "2rem", marginBottom: 12 }}>⬇️</div>
                Download Sample Data
              </button>
            </div>
          </div>
        </div>

        {/* File info */}
        {uploadedData && (
          <div style={card}>
            <h2
              style={{
                fontSize: "1.1rem",
                fontWeight: 700,
                marginBottom: 16,
                color: T.text,
              }}
            >
              📊 Uploaded Data: {fileName}
            </h2>
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  fontSize: ".85rem",
                  borderCollapse: "collapse",
                }}
              >
                <thead>
                  <tr style={{ borderBottom: `1px solid ${T.border}` }}>
                    {Object.keys(uploadedData[0]).map((header) => (
                      <th
                        key={header}
                        style={{
                          padding: "12px",
                          textAlign: "left",
                          fontWeight: 600,
                          color: T.gold,
                        }}
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {uploadedData.map((row, i) => (
                    <tr
                      key={i}
                      style={{ borderBottom: `1px solid ${T.border}` }}
                    >
                      {Object.values(row).map((val, j) => (
                        <td key={j} style={{ padding: "12px", color: T.text }}>
                          {val}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ marginTop: 16, fontSize: ".85rem", color: T.muted }}>
              Total rows: {uploadedData.length}
            </div>
          </div>
        )}

        {/* Documentation */}
        <div style={card}>
          <h2
            style={{
              fontSize: "1.25rem",
              fontWeight: 700,
              marginBottom: 16,
              color: T.text,
            }}
          >
            📚 Quick Start Guide
          </h2>
          <div style={{ fontSize: ".9rem", lineHeight: 1.8, color: T.text }}>
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontWeight: 600, marginBottom: 8 }}>
                1. Download Sample Data
              </div>
              <p style={{ color: T.muted }}>
                Click the "Download Sample Data" button to get a CSV template
                with the correct format.
              </p>
            </div>
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontWeight: 600, marginBottom: 8 }}>
                2. Add Your Sales Data
              </div>
              <p style={{ color: T.muted }}>
                Replace the sample data with your actual sales information.
                Columns should be: Date, Product, Units, Revenue, Category.
              </p>
            </div>
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontWeight: 600, marginBottom: 8 }}>
                3. Upload CSV File
              </div>
              <p style={{ color: T.muted }}>
                Click the upload area and select your CSV file. The data will be
                parsed and displayed immediately.
              </p>
            </div>
            <div>
              <div style={{ fontWeight: 600, marginBottom: 8 }}>
                4. Integration
              </div>
              <p style={{ color: T.muted }}>
                Use the APEX UI components to visualize and analyze your
                uploaded data in custom dashboards.
              </p>
            </div>
          </div>
        </div>

        {/* Features */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 16,
          }}
        >
          {[
            {
              icon: "📈",
              title: "Analytics",
              desc: "Real-time sales analytics and insights",
            },
            {
              icon: "📊",
              title: "Dashboard",
              desc: "Customizable dashboard components",
            },
            {
              icon: "⚡",
              title: "AI Insights",
              desc: "Claude-powered business intelligence",
            },
          ].map((feature, i) => (
            <div key={i} style={card}>
              <div style={{ fontSize: "2rem", marginBottom: 12 }}>
                {feature.icon}
              </div>
              <div style={{ fontWeight: 600, marginBottom: 4, color: T.text }}>
                {feature.title}
              </div>
              <div style={{ fontSize: ".85rem", color: T.muted }}>
                {feature.desc}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
