/**
 * APEX UI — Main Entry Point
 *
 * Import everything from here:
 *   import { KpiCard, KpiGrid, ApexAreaChart, DataTable, AIInsightPanel } from '@apex-ui/dashboard';
 *
 * Or import by category:
 *   import { KpiCard } from '@apex-ui/dashboard/kpi';
 *   import { ApexAreaChart } from '@apex-ui/dashboard/charts';
 *   import { DataTable } from '@apex-ui/dashboard/tables';
 *   import { AIInsightPanel } from '@apex-ui/dashboard/ai';
 */

// ── KPI ───────────────────────────────────────────────────────────────────────
export { AnimatedNumber, StatBadge, KpiCard, KpiGrid } from "./components/kpi/index.jsx";

// ── Charts ────────────────────────────────────────────────────────────────────
export { ApexAreaChart, ApexBarChart, ApexDonutChart } from "./components/charts/index.jsx";

// ── Tables ────────────────────────────────────────────────────────────────────
export { DataTable, ProgressCell, TableBadge } from "./components/tables/index.jsx";

// ── AI ────────────────────────────────────────────────────────────────────────
export { AIInsightPanel, AILoadingDots, AIChip } from "./components/ai/index.jsx";

// ── Theme ─────────────────────────────────────────────────────────────────────
export { default as apexTokens, apexColors } from "./components/theme/tokens.js";
