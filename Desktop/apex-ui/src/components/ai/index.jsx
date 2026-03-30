/**
 * APEX UI — AI Insight Panel
 *
 * Components:
 *   <AIInsightPanel />   — full AI panel with generate button + streaming display
 *   <AILoadingDots />    — animated loading indicator
 *   <AIChip />           — "POWERED" status chip
 *
 * Requires: Anthropic API accessible via /v1/messages (no API key needed in browser
 * when proxied through your backend, or when using claude.ai artifact context).
 *
 * Usage:
 *   import { AIInsightPanel } from '@apex-ui/dashboard/ai';
 *
 *   <AIInsightPanel
 *     context={{ revenue: 88000, orders: 634, topProduct: "Earbuds" }}
 *     systemPrompt="You are an e-commerce analyst. Give 3 sharp insights."
 *   />
 */

import { useState } from "react";

// ── AILoadingDots ─────────────────────────────────────────────────────────────
export function AILoadingDots() {
  return (
    <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
      {[0, 1, 2].map(i => (
        <span key={i} style={{
          width: 6, height: 6, borderRadius: "50%",
          background: "var(--apex-accent)",
          display: "inline-block",
          animation: `apexPulseDot 1.2s ${i * 0.2}s ease-in-out infinite`,
        }} />
      ))}
    </div>
  );
}

// ── AIChip ────────────────────────────────────────────────────────────────────
export function AIChip({ label = "POWERED" }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      padding: "4px 10px", borderRadius: 20,
      fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.05em",
      background: "rgba(245,166,35,0.1)", color: "var(--apex-accent)",
      border: "1px solid rgba(245,166,35,0.2)",
    }}>
      {label}
    </span>
  );
}

// ── Spinner ───────────────────────────────────────────────────────────────────
function Spinner() {
  return (
    <div style={{
      width: 16, height: 16,
      border: "2px solid var(--apex-border)",
      borderTopColor: "var(--apex-accent)",
      borderRadius: "50%",
      animation: "apexSpin 0.7s linear infinite",
    }} />
  );
}

// ── AIInsightPanel ────────────────────────────────────────────────────────────
/**
 * @param {object}   context        — data object passed to Claude as JSON context
 * @param {string}   systemPrompt   — custom system prompt for Claude
 * @param {string}   userPrompt     — override user message (optional)
 * @param {string}   title          — panel title (default "AI INTELLIGENCE")
 * @param {string}   model          — Claude model (default claude-sonnet-4-20250514)
 * @param {number}   maxTokens      — max response tokens (default 1000)
 * @param {Function} onInsight      — callback(insightText) when insight is generated
 */
export function AIInsightPanel({
  context = {},
  systemPrompt = "You are a business analytics AI. Give 3 sharp, specific, actionable insights in 3-4 sentences total. Be direct and data-driven. No fluff.",
  userPrompt,
  title = "AI INTELLIGENCE",
  model = "claude-sonnet-4-20250514",
  maxTokens = 1000,
  onInsight,
}) {
  const [insight, setInsight] = useState("");
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [error, setError] = useState("");

  const generate = async () => {
    setLoading(true);
    setInsight("");
    setError("");

    const message = userPrompt || `Analyze this data and give insights:\n${JSON.stringify(context, null, 2)}`;

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model,
          max_tokens: maxTokens,
          system: systemPrompt,
          messages: [{ role: "user", content: message }],
        }),
      });

      if (!res.ok) throw new Error(`API error: ${res.status}`);
      const data = await res.json();
      const text = data.content?.find(b => b.type === "text")?.text || "";

      setInsight(text);
      setGenerated(true);
      onInsight?.(text);
    } catch (e) {
      setError("Failed to connect. Check your API configuration.");
    }

    setLoading(false);
  };

  return (
    <div style={{
      background: "linear-gradient(135deg, var(--apex-surface) 0%, var(--apex-surface2) 100%)",
      border: "1px solid var(--apex-border)",
      borderLeft: "3px solid var(--apex-accent)",
      borderRadius: 16,
      padding: 24,
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Ambient glow */}
      <div style={{
        position: "absolute", top: 0, right: 0,
        width: 200, height: 200,
        background: "radial-gradient(circle, var(--apex-glow) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 28, height: 28, borderRadius: 8,
            background: "var(--apex-glow)", border: "1px solid rgba(245,166,35,0.3)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14,
          }}>
            ✦
          </div>
          <span style={{ fontWeight: 700, fontSize: "0.9rem", letterSpacing: "0.05em" }}>{title}</span>
          <AIChip />
        </div>

        <button
          onClick={generate}
          disabled={loading}
          style={{
            background: loading
              ? "var(--apex-surface2)"
              : "linear-gradient(135deg, var(--apex-accent2), var(--apex-accent))",
            color: loading ? "var(--apex-muted)" : "#0e0e10",
            border: "none", borderRadius: 8, padding: "8px 16px",
            fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.78rem",
            letterSpacing: "0.08em", cursor: loading ? "not-allowed" : "pointer",
            display: "flex", alignItems: "center", gap: 8,
            transition: "all 0.2s",
          }}
        >
          {loading
            ? <><Spinner /><span>ANALYSING...</span></>
            : <span>{generated ? "↻ REFRESH" : "⚡ GENERATE"}</span>
          }
        </button>
      </div>

      {/* Body */}
      <div style={{ position: "relative" }}>
        {!insight && !loading && !error && (
          <div style={{ padding: "20px 0", color: "var(--apex-muted)", fontSize: "0.85rem", lineHeight: 1.6 }}>
            Click <strong style={{ color: "var(--apex-accent)" }}>⚡ GENERATE</strong> to get AI-powered insights from your current data.
          </div>
        )}

        {loading && (
          <div style={{ padding: "20px 0", display: "flex", alignItems: "center", gap: 12 }}>
            <AILoadingDots />
            <span style={{ color: "var(--apex-muted)", fontSize: "0.82rem" }}>Analysing your data...</span>
          </div>
        )}

        {error && !loading && (
          <div style={{
            padding: "12px 16px", borderRadius: 8,
            background: "rgba(255,90,90,0.08)", border: "1px solid rgba(255,90,90,0.2)",
            color: "var(--apex-red)", fontSize: "0.82rem", fontFamily: "'DM Mono', monospace",
          }}>
            {error}
          </div>
        )}

        {insight && !loading && (
          <div style={{
            fontSize: "0.88rem", lineHeight: 1.8, color: "var(--apex-text)",
            fontFamily: "'DM Mono', monospace", fontWeight: 300,
            whiteSpace: "pre-wrap",
            animation: "apexFadeUp 0.4s both",
          }}>
            {insight}
          </div>
        )}
      </div>
    </div>
  );
}
