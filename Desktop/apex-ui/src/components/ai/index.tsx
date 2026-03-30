/**
 * APEX UI — AI Insight Panel Components
 *
 * Components exported:
 *   - AiInsightPanel     — full panel with generate button + streaming output
 *   - AiInsightCard      — compact card variant for sidebar use
 *   - AiLoadingDots      — reusable animated loading indicator
 *   - AiSpinner          — circular spinner
 *
 * Usage:
 *   <AiInsightPanel
 *     title="Sales Intelligence"
 *     prompt="Analyse this data: ..."
 *     apiKey={process.env.ANTHROPIC_API_KEY}
 *   />
 */

'use client';

import React, { useState, useCallback } from 'react';

// ─── Types ──────────────────────────────────────────────────────────

export interface AiInsightPanelProps {
  title?: string;
  prompt: string;
  apiKey?: string;               // optional — omit to use server-side proxy
  proxyUrl?: string;             // e.g. '/api/ai-insights'
  model?: string;
  maxTokens?: number;
  buttonLabel?: string;
  refreshLabel?: string;
  placeholder?: string;
  className?: string;
  style?: React.CSSProperties;
}

export interface AiInsightCardProps extends AiInsightPanelProps {
  icon?: string;
  badge?: string;
}

// ─── Loading Primitives ─────────────────────────────────────────────

export function AiLoadingDots({ color = 'var(--apex-accent)' }: { color?: string }) {
  return (
    <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
      {[0, 1, 2].map(i => (
        <span key={i} style={{
          width: 6, height: 6, borderRadius: '50%', background: color,
          animation: `apex-pulse-dot 1.2s ease-in-out ${i * 0.2}s infinite`,
        }} />
      ))}
    </div>
  );
}

export function AiSpinner({ size = 16, color = 'var(--apex-accent)' }: { size?: number; color?: string }) {
  return (
    <div style={{
      width: size, height: size,
      border: `2px solid var(--apex-border)`,
      borderTopColor: color,
      borderRadius: '50%',
      animation: 'apex-spin 0.7s linear infinite',
    }} />
  );
}

// ─── Core fetch helper ───────────────────────────────────────────────

async function fetchInsight({
  prompt, apiKey, proxyUrl,
  model = 'claude-sonnet-4-20250514',
  maxTokens = 1000,
}: {
  prompt: string;
  apiKey?: string;
  proxyUrl?: string;
  model?: string;
  maxTokens?: number;
}): Promise<string> {
  const url = proxyUrl ?? 'https://api.anthropic.com/v1/messages';

  const body: Record<string, any> = {
    model,
    max_tokens: maxTokens,
    messages: [{ role: 'user', content: prompt }],
  };

  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (apiKey) headers['x-api-key'] = apiKey;

  const res = await fetch(url, { method: 'POST', headers, body: JSON.stringify(body) });
  if (!res.ok) throw new Error(`API error: ${res.status}`);

  const data = await res.json();
  return data.content?.find((b: any) => b.type === 'text')?.text ?? 'No insight generated.';
}

// ─── AiInsightPanel ─────────────────────────────────────────────────

export function AiInsightPanel({
  title = 'AI Intelligence',
  prompt,
  apiKey,
  proxyUrl,
  model,
  maxTokens,
  buttonLabel = '⚡ GENERATE',
  refreshLabel = '↻ REFRESH',
  placeholder = 'Click Generate to get AI-powered insights from your dashboard data.',
  className = '',
  style = {},
}: AiInsightPanelProps) {
  const [insight, setInsight]   = useState('');
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');
  const [generated, setGenerated] = useState(false);

  const generate = useCallback(async () => {
    setLoading(true); setError(''); setInsight('');
    try {
      const text = await fetchInsight({ prompt, apiKey, proxyUrl, model, maxTokens });
      setInsight(text);
      setGenerated(true);
    } catch (e: any) {
      setError(e.message ?? 'Something went wrong. Check your API key or proxy.');
    }
    setLoading(false);
  }, [prompt, apiKey, proxyUrl, model, maxTokens]);

  return (
    <div
      className={`apex-ai-panel ${className}`}
      style={{
        background: 'linear-gradient(135deg, var(--apex-surface) 0%, var(--apex-surface2) 100%)',
        border: '1px solid var(--apex-border)',
        borderLeft: '3px solid var(--apex-accent)',
        borderRadius: 16,
        padding: 24,
        position: 'relative',
        overflow: 'hidden',
        ...style,
      }}
    >
      {/* Ambient glow */}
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
            background: 'var(--apex-glow)', border: '1px solid rgba(245,166,35,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14,
          }}>✦</div>
          <span style={{ fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.05em' }}>
            {title.toUpperCase()}
          </span>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '3px 10px', borderRadius: 20,
            fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.05em',
            background: 'rgba(245,166,35,0.1)', color: 'var(--apex-accent)',
            border: '1px solid rgba(245,166,35,0.2)',
          }}>POWERED</span>
        </div>

        <button
          onClick={generate}
          disabled={loading}
          style={{
            background: loading
              ? 'var(--apex-surface2)'
              : 'linear-gradient(135deg, var(--apex-accent2), var(--apex-accent))',
            color: loading ? 'var(--apex-muted)' : '#0e0e10',
            border: 'none', borderRadius: 8,
            padding: '8px 16px',
            fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.78rem',
            letterSpacing: '0.08em',
            cursor: loading ? 'not-allowed' : 'pointer',
            display: 'flex', alignItems: 'center', gap: 8,
            transition: 'all 0.2s',
          }}
        >
          {loading ? <><AiSpinner size={14} color="var(--apex-muted)" /><span>ANALYSING...</span></> : (generated ? refreshLabel : buttonLabel)}
        </button>
      </div>

      {/* Content */}
      {!insight && !loading && !error && (
        <p style={{ color: 'var(--apex-muted)', fontSize: '0.85rem', lineHeight: 1.6 }}>
          {placeholder}
        </p>
      )}

      {loading && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0' }}>
          <AiLoadingDots />
          <span style={{ color: 'var(--apex-muted)', fontSize: '0.82rem' }}>Analysing your data...</span>
        </div>
      )}

      {error && (
        <p style={{
          color: 'var(--apex-danger)', fontSize: '0.82rem', lineHeight: 1.5,
          background: 'rgba(255,90,90,0.08)', border: '1px solid rgba(255,90,90,0.2)',
          borderRadius: 8, padding: '10px 14px',
        }}>
          ⚠ {error}
        </p>
      )}

      {insight && !loading && (
        <div style={{
          fontSize: '0.88rem', lineHeight: 1.8,
          color: 'var(--apex-text)',
          fontFamily: '"DM Mono", monospace', fontWeight: 300,
          whiteSpace: 'pre-wrap',
          animation: 'apex-fade-up 0.4s both',
        }}>
          {insight}
        </div>
      )}
    </div>
  );
}

// ─── AiInsightCard (compact variant) ────────────────────────────────

export function AiInsightCard({
  icon = '✦',
  badge = 'AI',
  title = 'Quick Insight',
  ...rest
}: AiInsightCardProps) {
  return (
    <AiInsightPanel
      {...rest}
      title={title}
      style={{
        borderRadius: 12,
        padding: 18,
        ...rest.style,
      }}
    />
  );
}
