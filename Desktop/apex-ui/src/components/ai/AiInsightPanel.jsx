import React, { useState } from 'react';

/**
 * AiInsightPanel — apex-ui
 *
 * A premium AI-powered insight panel that calls the Anthropic API
 * to generate contextual business intelligence from dashboard data.
 *
 * @prop {string}   title        - Panel title (default: "AI INTELLIGENCE")
 * @prop {object}   data         - Key-value pairs describing your dashboard context
 * @prop {string}   [prompt]     - Custom system prompt override
 * @prop {string}   [apiKey]     - Anthropic API key (or set NEXT_PUBLIC_ANTHROPIC_API_KEY)
 * @prop {string}   [model]      - Claude model (default: claude-sonnet-4-20250514)
 * @prop {number}   [maxTokens]  - Max tokens (default: 1000)
 *
 * @example
 * <AiInsightPanel
 *   title="AI INTELLIGENCE"
 *   data={{
 *     revenue: '$88,000 (+18% MoM)',
 *     orders: '634 (+12% MoM)',
 *     topProduct: 'ProMax Earbuds',
 *     decliningProduct: 'Desk Lamp X3',
 *   }}
 * />
 */
export function AiInsightPanel({
  title = 'AI INTELLIGENCE',
  data = {},
  prompt,
  apiKey,
  model = 'claude-sonnet-4-20250514',
  maxTokens = 1000,
}) {
  const [insight, setInsight] = useState('');
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);

  const defaultPrompt = `You are an e-commerce analytics AI assistant. 
Given this dashboard data:
${Object.entries(data).map(([k, v]) => `- ${k}: ${v}`).join('\n')}

Generate 3 sharp, specific, and actionable business insights in 3–4 sentences total.
Be direct and data-driven. No fluff or filler. 
Format: plain text, one insight per line, no bullets or numbering.`;

  const generate = async () => {
    setLoading(true);
    setInsight('');
    try {
      const key = apiKey || process.env.NEXT_PUBLIC_ANTHROPIC_API_KEY;
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          max_tokens: maxTokens,
          messages: [{ role: 'user', content: prompt || defaultPrompt }],
        }),
      });
      const json = await res.json();
      const text = json.content?.find(b => b.type === 'text')?.text || 'No insight returned.';
      setInsight(text);
      setGenerated(true);
    } catch (err) {
      setInsight('⚠ Could not connect to Claude API. Check your API key and network.');
    }
    setLoading(false);
  };

  return (
    <div style={{
      background: 'linear-gradient(135deg, var(--apex-surface) 0%, var(--apex-surface2) 100%)',
      border: '1px solid var(--apex-border)',
      borderLeft: '3px solid var(--apex-gold)',
      borderRadius: 16,
      padding: 24,
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Glow orb */}
      <div style={{
        position: 'absolute', top: 0, right: 0,
        width: 200, height: 200,
        background: 'radial-gradient(circle, var(--apex-glow) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 28, height: 28, borderRadius: 8,
            background: 'var(--apex-glow)',
            border: '1px solid rgba(245,166,35,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14,
          }}>✦</div>
          <span style={{ fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.05em' }}>{title}</span>
          <span className="apex-chip apex-chip-gold">CLAUDE AI</span>
        </div>

        <button
          onClick={generate}
          disabled={loading}
          style={{
            background: loading
              ? 'var(--apex-surface2)'
              : 'linear-gradient(135deg, var(--apex-gold2), var(--apex-gold))',
            color: loading ? 'var(--apex-muted)' : '#0e0e10',
            border: 'none',
            borderRadius: 8,
            padding: '8px 16px',
            fontFamily: "'Syne', sans-serif",
            fontWeight: 700,
            fontSize: '0.78rem',
            letterSpacing: '0.08em',
            cursor: loading ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            transition: 'all 0.2s',
          }}
        >
          {loading
            ? <><Spinner /> ANALYSING...</>
            : <>{generated ? '↻ REFRESH' : '⚡ GENERATE'}</>
          }
        </button>
      </div>

      {/* States */}
      {!insight && !loading && (
        <div style={{ padding: '16px 0', color: 'var(--apex-muted)', fontSize: '0.85rem', lineHeight: 1.6 }}>
          Click <strong style={{ color: 'var(--apex-gold)' }}>⚡ GENERATE</strong> to get AI-powered insights from your dashboard data.
        </div>
      )}
      {loading && (
        <div style={{ padding: '16px 0', display: 'flex', alignItems: 'center', gap: 12 }}>
          <PulseDots />
          <span style={{ color: 'var(--apex-muted)', fontSize: '0.82rem' }}>Analysing your data...</span>
        </div>
      )}
      {insight && !loading && (
        <div style={{
          fontSize: '0.88rem',
          lineHeight: 1.75,
          color: 'var(--apex-text)',
          fontFamily: "'DM Mono', monospace",
          fontWeight: 300,
          whiteSpace: 'pre-wrap',
          animation: 'fadeUp 0.4s both',
        }}>
          {insight}
        </div>
      )}
    </div>
  );
}

// ── Internal micro-components ──────────────────────────────

function Spinner() {
  return (
    <div style={{
      width: 14, height: 14,
      border: '2px solid var(--apex-border)',
      borderTopColor: 'var(--apex-gold)',
      borderRadius: '50%',
      animation: 'spin 0.7s linear infinite',
    }} />
  );
}

function PulseDots() {
  return (
    <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
      {[0, 0.2, 0.4].map((delay, i) => (
        <div key={i} style={{
          width: 6, height: 6, borderRadius: '50%',
          background: 'var(--apex-gold)',
          animation: `pulseDot 1.2s ${delay}s ease-in-out infinite`,
        }} />
      ))}
    </div>
  );
}
