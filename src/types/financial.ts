// ─── Interfaces del módulo financiero ─────────────────────────────────────────

export interface KpiMetric {
  label: string;
  value: number;
  formattedValue: string;
  trend?: "up" | "down" | "neutral";
  trendPercent?: number;
}

export interface DashboardMetrics {
  ventas: KpiMetric;
  gastos: KpiMetric;
  utilidad: KpiMetric;
  flujoCaja: KpiMetric;
  margen: KpiMetric;
}

export type AlertSeverity = "high" | "medium" | "low";

export interface DashboardAlert {
  id: string;
  severity: AlertSeverity;
  title: string;
  description: string;
}

export interface AiInsight {
  id: string;
  text: string;
}

export interface DashboardAiSummary {
  summary: string;
  insights: AiInsight[];
}

export type RiskLevel = "Bajo" | "Medio" | "Alto";

export interface CashFlowForecastDay {
  date: string;
  inflow: number;
  outflow: number;
  balance: number;
}

export interface CashFlowForecast {
  currentBalance: number;
  formattedBalance: string;
  riskLevel: RiskLevel;
  forecast: CashFlowForecastDay[];
  aiExplanation: string;
}
