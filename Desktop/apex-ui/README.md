# APEX UI

> Production-grade React + Tailwind component library for e-commerce & analytics dashboards.

**KPI Cards · Charts · Data Tables · AI Insight Panels**

---

## Install

```bash
npm install apex-ui recharts
```

## Setup

**1. Import the theme CSS** (once, in your root layout or `_app.tsx`):

```tsx
import 'apex-ui/styles';
```

**2. Add APEX tokens to your `tailwind.config.js`:**

```js
// Copy the provided tailwind.config.js into your project root
// It extends your config with apex-* color tokens, fonts, and animations
```

**3. Wrap your app with dark/light mode:**

```tsx
import { useApexTheme } from 'apex-ui';

export default function App() {
  const { isDark, toggle } = useApexTheme();
  return (
    <div className={isDark ? '' : 'light'}>
      {/* your app */}
      <button onClick={toggle}>Toggle Theme</button>
    </div>
  );
}
```

---

## Components

### KPI Cards

```tsx
import { KpiCard, KpiCardMini, KpiCardSparkline, TrendBadge } from 'apex-ui';

// Standard animated card
<KpiCard
  label="Total Revenue"
  value={88000}
  prefix="$"
  trend={18}
  sublabel="vs $74,500 last month"
  animate
/>

// Compact single-line
<KpiCardMini label="Sessions" value={48291} trend={9} />

// With sparkline chart
<KpiCardSparkline
  label="Revenue"
  value={88000}
  prefix="$"
  trend={18}
  data={[{ v: 30 }, { v: 55 }, { v: 72 }, { v: 88 }]}
/>
```

### Charts

```tsx
import { ApexAreaChart, ApexBarChart, ApexDonutChart } from 'apex-ui';

// Multi-series area chart
<ApexAreaChart
  data={monthlyData}
  series={[
    { key: 'revenue', label: 'Revenue', color: 'var(--apex-chart-1)' },
    { key: 'orders',  label: 'Orders',  color: 'var(--apex-chart-3)' },
  ]}
  xKey="month"
  height={240}
  formatY={(v) => `$${(v / 1000).toFixed(0)}k`}
/>

// Bar chart
<ApexBarChart
  data={weeklyData}
  series={[{ key: 'sales', label: 'Sales' }]}
  xKey="day"
  height={200}
/>

// Donut chart with legend
<ApexDonutChart
  data={[
    { name: 'Electronics', value: 38 },
    { name: 'Apparel',     value: 27 },
    { name: 'Home',        value: 18 },
    { name: 'Sports',      value: 17 },
  ]}
  showLegend
  formatValue={(v) => `${v}%`}
/>
```

### Data Table

```tsx
import { ApexTable, ProgressCell, TrendCell } from 'apex-ui';

const columns = [
  { key: 'product',  label: 'Product' },
  { key: 'units',    label: 'Units Sold', sortable: true },
  { key: 'revenue',  label: 'Revenue',    sortable: true,
    render: (v) => `$${v.toLocaleString()}` },
  { key: 'units',    label: 'Share',
    render: (v) => <ProgressCell value={v} max={1240} /> },
  { key: 'growth',   label: 'Growth',
    render: (v) => <TrendCell value={v} /> },
];

<ApexTable
  columns={columns}
  data={products}
  searchable
  searchKeys={['product']}
  pageSize={10}
  onRowClick={(row) => router.push(`/products/${row.id}`)}
/>
```

### AI Insight Panel

```tsx
import { AiInsightPanel, AiInsightCard } from 'apex-ui';

// Full panel (recommended for main dashboard)
<AiInsightPanel
  title="Sales Intelligence"
  prompt={`Analyse: revenue $88k (+18%), orders 634, refund 2.1%.
  Give 3 actionable insights.`}
  proxyUrl="/api/ai-insights"   // ← recommended: use your own proxy
/>

// Compact card variant
<AiInsightCard
  title="Quick Insight"
  prompt={inventoryPrompt}
  proxyUrl="/api/ai-insights"
/>
```

**Backend proxy example (Next.js API route):**

```ts
// app/api/ai-insights/route.ts
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic(); // uses ANTHROPIC_API_KEY env var

export async function POST(req: Request) {
  const { messages } = await req.json();
  const response = await client.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 1000,
    messages,
  });
  return Response.json(response);
}
```

---

## Theming

All components use CSS custom properties. Override the defaults to match your brand:

```css
/* Custom purple theme */
:root {
  --apex-accent:  #7c3aed;
  --apex-accent2: #6d28d9;
  --apex-glow:    rgba(124, 58, 237, 0.15);
}
```

### Full token reference

| Token              | Default (dark) | Description         |
|--------------------|----------------|---------------------|
| `--apex-bg`        | `#0e0e10`      | Page background     |
| `--apex-surface`   | `#16161a`      | Card background     |
| `--apex-surface2`  | `#1e1e24`      | Input/hover surface |
| `--apex-border`    | `rgba(255,255,255,0.07)` | Borders  |
| `--apex-text`      | `#f0ede8`      | Primary text        |
| `--apex-muted`     | `#7a7885`      | Secondary text      |
| `--apex-accent`    | `#f5a623`      | Brand / CTA color   |
| `--apex-success`   | `#3ecf8e`      | Positive trends     |
| `--apex-danger`    | `#ff5a5a`      | Negative trends     |

---

## Package Contents

```
apex-ui/
├── src/
│   ├── components/
│   │   ├── kpi/        KpiCard, KpiCardMini, KpiCardSparkline
│   │   ├── charts/     ApexAreaChart, ApexBarChart, ApexDonutChart
│   │   ├── tables/     ApexTable, ProgressCell, TrendCell
│   │   └── ai/         AiInsightPanel, AiInsightCard
│   ├── hooks/
│   │   └── useApexTheme.ts
│   └── lib/
│       └── apex-theme.css
├── showcase/
│   └── index.html      ← Live interactive demo
├── tailwind.config.js  ← Drop into your project
└── README.md
```

---

## License

MIT © 2026
