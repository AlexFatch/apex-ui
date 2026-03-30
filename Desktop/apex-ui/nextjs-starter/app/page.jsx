'use client';

/**
 * apex-ui — Next.js Starter
 * ─────────────────────────
 * Drop-in dashboard page demonstrating all apex-ui components.
 * Replace mock data with your real API calls.
 */

import { useState } from 'react';
import { KpiCard, KpiGrid }         from '../../../src/components/kpi/KpiCard';
import { ApexAreaChart, ApexDonutChart } from '../../../src/components/charts/Charts';
import { ApexTable }                from '../../../src/components/tables/ApexTable';
import { AiInsightPanel }           from '../../../src/components/ai/AiInsightPanel';
import { useTheme }                 from '../../../src/hooks/useTheme';

// ── Mock data (replace with your API) ─────────────────────
const revenueData = [
  { month: 'Aug', revenue: 42000, orders: 310 },
  { month: 'Sep', revenue: 55000, orders: 398 },
  { month: 'Oct', revenue: 49000, orders: 352 },
  { month: 'Nov', revenue: 78000, orders: 601 },
  { month: 'Dec', revenue: 96000, orders: 740 },
  { month: 'Jan', revenue: 61000, orders: 445 },
  { month: 'Feb', revenue: 72000, orders: 521 },
  { month: 'Mar', revenue: 88000, orders: 634 },
];

const categoryData = [
  { name: 'Electronics', value: 38 },
  { name: 'Apparel',     value: 27 },
  { name: 'Home & Garden', value: 18 },
  { name: 'Sports',      value: 17 },
];

const products = [
  { name: 'ProMax Wireless Earbuds', units: 1240, revenue: '$62,000', growth: '+18%', up: true },
  { name: 'Urban Sneaker Pack',      units: 984,  revenue: '$49,200', growth: '+11%', up: true },
  { name: 'Smart Desk Lamp X3',      units: 762,  revenue: '$30,480', growth: '-3%',  up: false },
  { name: 'Fitness Tracker Band',    units: 641,  revenue: '$25,640', growth: '+24%', up: true },
  { name: 'Ceramic Pour-Over Set',   units: 528,  revenue: '$21,120', growth: '+7%',  up: true },
];

const tableColumns = [
  { key: 'name',    label: 'Product', type: 'icon-text', width: '2fr' },
  { key: 'units',   label: 'Units',   type: 'progress', maxValue: 1500, width: '1.2fr' },
  { key: 'revenue', label: 'Revenue', type: 'mono' },
  { key: 'growth',  label: 'Growth',  type: 'badge', badgeKey: 'up' },
];

const aiData = {
  'Revenue (MoM)':     '$88,000 (+18%)',
  'Orders (MoM)':      '634 (+12%)',
  'Conversion Rate':   '3.8% (+0.4%)',
  'Avg Order Value':   '$138.80 (+5%)',
  'Top Product':       'ProMax Earbuds (+18%)',
  'Declining Product': 'Smart Desk Lamp X3 (-3%)',
  'Top Category':      'Electronics (38% of revenue)',
};

// ── Page ──────────────────────────────────────────────────
export default function DashboardPage() {
  const { isDark, toggleTheme } = useTheme();
  const [activeNav, setActiveNav] = useState('Overview');

  return (
    <div style={{ minHeight: '100vh', background: 'var(--apex-bg)' }}>

      {/* NAV */}
      <nav style={{
        borderBottom: '1px solid var(--apex-border)',
        padding: '0 32px',
        height: 60,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        background: 'var(--apex-bg)',
        zIndex: 50,
        backdropFilter: 'blur(12px)',
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 28, height: 28,
            background: 'linear-gradient(135deg, var(--apex-gold2), var(--apex-gold))',
            borderRadius: 7,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 13, fontWeight: 800, color: '#0e0e10',
          }}>A</div>
          <span style={{ fontWeight: 800, fontSize: '1rem', letterSpacing: '0.08em' }}>APEX</span>
        </div>

        {/* Nav links */}
        <div style={{ display: 'flex', gap: 4 }}>
          {['Overview', 'Products', 'Customers', 'Reports'].map(n => (
            <button
              key={n}
              onClick={() => setActiveNav(n)}
              style={{
                padding: '8px 16px',
                borderRadius: 8,
                border: 'none',
                background: activeNav === n ? 'var(--apex-glow)' : 'transparent',
                color: activeNav === n ? 'var(--apex-gold)' : 'var(--apex-muted)',
                fontFamily: "'Syne', sans-serif",
                fontWeight: 600,
                fontSize: '0.82rem',
                letterSpacing: '0.04em',
                cursor: 'pointer',
              }}
            >
              {n}
            </button>
          ))}
        </div>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          style={{
            background: 'var(--apex-surface2)',
            border: '1px solid var(--apex-border)',
            borderRadius: 8,
            padding: '6px 12px',
            color: 'var(--apex-muted)',
            fontFamily: "'Syne', sans-serif",
            fontSize: '0.78rem',
            cursor: 'pointer',
          }}
        >
          {isDark ? '☀ Light' : '☽ Dark'}
        </button>
      </nav>

      {/* MAIN */}
      <main style={{ padding: 32, maxWidth: 1400, margin: '0 auto' }}>

        {/* Page title */}
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 4 }}>
            Sales Overview
          </h1>
          <p style={{ color: 'var(--apex-muted)', fontSize: '0.85rem' }}>
            Last 30 days · March 2026 · <span style={{ color: 'var(--apex-green)' }}>● Live</span>
          </p>
        </div>

        {/* KPIs */}
        <div style={{ marginBottom: 24 }}>
          <KpiGrid cols={4}>
            <KpiCard label="Total Revenue"  value={88000} prefix="$"  badge="+18%" badgeUp sublabel="vs $74,500 last month" delay={0}   icon="💰" />
            <KpiCard label="Total Orders"   value={634}               badge="+12%" badgeUp sublabel="3.8% conversion rate"  delay={80}  icon="📦" />
            <KpiCard label="Avg Order Value" value={138} prefix="$" suffix=".80" badge="+5%" badgeUp sublabel="↑ upsell working" delay={160} icon="🛒" />
            <KpiCard label="Refund Rate"    value={2}   suffix=".1%"  badge="-0.3%" badgeUp sublabel="Industry avg: 3.5%"   delay={240} icon="↩" />
          </KpiGrid>
        </div>

        {/* Charts */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16, marginBottom: 24 }}>
          <ApexAreaChart
            title="REVENUE TREND"
            subtitle="Aug 2025 – Mar 2026"
            data={revenueData}
            xKey="month"
            series={[
              { key: 'revenue', name: 'Revenue', color: 'var(--apex-gold)' },
              { key: 'orders',  name: 'Orders',  color: 'var(--apex-green)' },
            ]}
            formatter={(v, n) => n === 'Revenue' ? `$${v.toLocaleString()}` : v}
          />
          <ApexDonutChart
            title="REVENUE BY CATEGORY"
            subtitle="This month"
            data={categoryData}
          />
        </div>

        {/* AI Panel */}
        <div style={{ marginBottom: 24 }}>
          <AiInsightPanel
            title="AI INTELLIGENCE"
            data={aiData}
          />
        </div>

        {/* Table */}
        <ApexTable
          title="TOP PRODUCTS"
          subtitle="By units sold · March 2026"
          columns={tableColumns}
          rows={products}
          searchable
        />

      </main>
    </div>
  );
}
