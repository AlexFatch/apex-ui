/**
 * APEX UI — Table Components
 *
 * Components:
 *   <DataTable />        — full-featured sortable data table
 *   <ProgressCell />     — inline progress bar cell
 *   <TableBadge />       — status badge for table cells
 *
 * Usage:
 *   import { DataTable } from '@apex-ui/dashboard/tables';
 */

import { useState } from "react";
import { StatBadge } from "../kpi/index.jsx";

// ── ProgressCell ──────────────────────────────────────────────────────────────
/**
 * @param {number} value   — 0–100
 * @param {number} max     — optional max to derive percentage
 * @param {string} label   — displayed text above bar
 */
export function ProgressCell({ value, max, label }) {
  const pct = max ? ((value / max) * 100).toFixed(0) : value;
  return (
    <div>
      {label && (
        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.82rem", marginBottom: 4 }}>
          {label}
        </div>
      )}
      <div style={{ height: 4, borderRadius: 2, background: "var(--apex-surface2)", width: 80, overflow: "hidden" }}>
        <div style={{
          height: "100%", borderRadius: 2, width: `${pct}%`,
          background: "linear-gradient(90deg, var(--apex-accent2), var(--apex-accent))",
          transition: "width 1s cubic-bezier(0.22,1,0.36,1)",
        }} />
      </div>
    </div>
  );
}

// ── TableBadge ────────────────────────────────────────────────────────────────
/**
 * @param {string}  label
 * @param {"success"|"warning"|"error"|"neutral"} variant
 */
export function TableBadge({ label, variant = "neutral" }) {
  const variantStyles = {
    success: { bg: "rgba(62,207,142,0.12)", color: "var(--apex-green)", border: "rgba(62,207,142,0.2)" },
    warning: { bg: "rgba(245,166,35,0.12)", color: "var(--apex-accent)", border: "rgba(245,166,35,0.2)" },
    error:   { bg: "rgba(255,90,90,0.12)",  color: "var(--apex-red)",   border: "rgba(255,90,90,0.2)" },
    neutral: { bg: "rgba(122,120,133,0.12)", color: "var(--apex-muted)", border: "rgba(122,120,133,0.2)" },
  };
  const s = variantStyles[variant];
  return (
    <span style={{
      background: s.bg, color: s.color, border: `1px solid ${s.border}`,
      borderRadius: 6, padding: "3px 9px", fontSize: "0.72rem",
      fontFamily: "'DM Mono', monospace", fontWeight: 500,
    }}>
      {label}
    </span>
  );
}

// ── DataTable ─────────────────────────────────────────────────────────────────
/**
 * @param {Array}  columns   — [{ key, label, render?, sortable?, align? }]
 *   - key:      data key string
 *   - label:    column header label
 *   - render:   optional custom render fn: (value, row) => ReactNode
 *   - sortable: boolean (default true)
 *   - align:    "left" | "right" | "center" (default "left")
 *
 * @param {Array}  rows      — array of data objects (must have unique `id` or index)
 * @param {string} title     — optional table title
 * @param {string} subtitle  — optional subtitle
 * @param {string} actionLabel — optional top-right button label
 * @param {Function} onAction  — action button click handler
 * @param {boolean} striped  — alternating row bg (default false)
 * @param {number}  pageSize — rows per page (default 10, set 0 to disable)
 */
export function DataTable({
  columns = [],
  rows = [],
  title,
  subtitle,
  actionLabel,
  onAction,
  striped = false,
  pageSize = 10,
}) {
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState("asc");
  const [page, setPage] = useState(0);

  // Sort
  const sorted = sortKey
    ? [...rows].sort((a, b) => {
        const av = a[sortKey], bv = b[sortKey];
        const cmp = typeof av === "number" ? av - bv : String(av).localeCompare(String(bv));
        return sortDir === "asc" ? cmp : -cmp;
      })
    : rows;

  // Paginate
  const paged = pageSize > 0 ? sorted.slice(page * pageSize, (page + 1) * pageSize) : sorted;
  const totalPages = pageSize > 0 ? Math.ceil(rows.length / pageSize) : 1;

  const handleSort = (key, sortable) => {
    if (!sortable) return;
    if (sortKey === key) setDir(sortDir === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("asc"); }
  };

  const setDir = (d) => setSortDir(d);

  const colStyle = (col) => ({
    textAlign: col.align || "left",
    padding: "0 8px",
    flex: col.flex || 1,
    minWidth: col.minWidth || 80,
  });

  return (
    <div style={{
      background: "var(--apex-surface)", border: "1px solid var(--apex-border)",
      borderRadius: 16, padding: 24,
      animation: "apexFadeUp 0.55s 0.32s cubic-bezier(0.22,1,0.36,1) both",
    }}>
      {/* Header */}
      {(title || actionLabel) && (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
          <div>
            {title && <div style={{ fontWeight: 700, fontSize: "0.9rem", letterSpacing: "0.04em", marginBottom: 2 }}>{title}</div>}
            {subtitle && <div style={{ color: "var(--apex-muted)", fontSize: "0.75rem", fontFamily: "'DM Mono', monospace" }}>{subtitle}</div>}
          </div>
          {actionLabel && (
            <button onClick={onAction} style={{
              background: "var(--apex-surface2)", border: "1px solid var(--apex-border)",
              color: "var(--apex-muted)", borderRadius: 8, padding: "6px 14px",
              fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: "0.75rem",
              cursor: "pointer", letterSpacing: "0.06em", transition: "color 0.15s",
            }}
              onMouseEnter={e => e.currentTarget.style.color = "var(--apex-text)"}
              onMouseLeave={e => e.currentTarget.style.color = "var(--apex-muted)"}
            >
              {actionLabel}
            </button>
          )}
        </div>
      )}

      {/* Column Headers */}
      <div style={{
        display: "flex", borderBottom: "1px solid var(--apex-border)",
        paddingBottom: 8, marginBottom: 4,
      }}>
        {columns.map(col => (
          <div key={col.key} style={{
            ...colStyle(col),
            fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.1em",
            textTransform: "uppercase", color: "var(--apex-muted)",
            cursor: col.sortable !== false ? "pointer" : "default",
            userSelect: "none", display: "flex", alignItems: "center", gap: 4,
          }}
            onClick={() => handleSort(col.key, col.sortable !== false)}
          >
            {col.label}
            {col.sortable !== false && sortKey === col.key && (
              <span style={{ fontSize: 10, color: "var(--apex-accent)" }}>
                {sortDir === "asc" ? "↑" : "↓"}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Rows */}
      {paged.map((row, i) => (
        <div key={row.id || i} style={{
          display: "flex", alignItems: "center",
          padding: "12px 0",
          borderBottom: i < paged.length - 1 ? "1px solid var(--apex-border)" : "none",
          background: striped && i % 2 === 1 ? "rgba(255,255,255,0.02)" : "transparent",
          transition: "background 0.15s",
        }}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(245,166,35,0.04)"}
          onMouseLeave={e => e.currentTarget.style.background = striped && i % 2 === 1 ? "rgba(255,255,255,0.02)" : "transparent"}
        >
          {columns.map(col => (
            <div key={col.key} style={{ ...colStyle(col), fontSize: "0.85rem", color: "var(--apex-text)" }}>
              {col.render ? col.render(row[col.key], row) : row[col.key]}
            </div>
          ))}
        </div>
      ))}

      {/* Pagination */}
      {pageSize > 0 && totalPages > 1 && (
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          marginTop: 16, paddingTop: 16, borderTop: "1px solid var(--apex-border)",
        }}>
          <span style={{ fontSize: "0.75rem", color: "var(--apex-muted)", fontFamily: "'DM Mono', monospace" }}>
            Page {page + 1} of {totalPages} · {rows.length} rows
          </span>
          <div style={{ display: "flex", gap: 6 }}>
            {["← Prev", "Next →"].map((label, i) => (
              <button key={label} onClick={() => setPage(p => i === 0 ? Math.max(0, p - 1) : Math.min(totalPages - 1, p + 1))}
                disabled={(i === 0 && page === 0) || (i === 1 && page === totalPages - 1)}
                style={{
                  background: "var(--apex-surface2)", border: "1px solid var(--apex-border)",
                  color: "var(--apex-muted)", borderRadius: 6, padding: "4px 12px",
                  fontFamily: "Syne, sans-serif", fontSize: "0.75rem", fontWeight: 600,
                  cursor: "pointer", opacity: ((i === 0 && page === 0) || (i === 1 && page === totalPages - 1)) ? 0.4 : 1,
                }}>
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
