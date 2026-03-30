/**
 * APEX UI — Main Entry Point
 * ─────────────────────────────────────────────
 * Import anything from 'apex-ui' in your project.
 *
 * Examples:
 *   import { KpiCard, ApexAreaChart, ApexTable, AiInsightPanel } from 'apex-ui';
 *   import { useApexTheme } from 'apex-ui/hooks';
 */

// ─── KPI & Metrics ────────────────────────────────────────────────
export {
  KpiCard,
  KpiCardMini,
  KpiCardSparkline,
  TrendBadge,
  AnimatedNumber,
} from './components/kpi';

export type {
  KpiCardProps,
  KpiSparklineProps,
} from './components/kpi';

// ─── Charts ───────────────────────────────────────────────────────
export {
  ApexAreaChart,
  ApexBarChart,
  ApexDonutChart,
  ApexChartTooltip,
} from './components/charts';

export type {
  ChartSeries,
  ApexAreaChartProps,
  ApexBarChartProps,
  ApexDonutChartProps,
  DonutSlice,
} from './components/charts';

// ─── Tables ───────────────────────────────────────────────────────
export {
  ApexTable,
  ProgressCell,
  TrendCell,
} from './components/tables';

export type {
  ApexColumn,
  ApexTableProps,
} from './components/tables';

// ─── AI Panels ────────────────────────────────────────────────────
export {
  AiInsightPanel,
  AiInsightCard,
  AiLoadingDots,
  AiSpinner,
} from './components/ai';

export type {
  AiInsightPanelProps,
  AiInsightCardProps,
} from './components/ai';

// ─── Hooks ────────────────────────────────────────────────────────
export { useApexTheme } from './hooks/useApexTheme';
