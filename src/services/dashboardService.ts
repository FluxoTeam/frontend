import type {
  DashboardMetrics,
  DashboardAlert,
  DashboardAiSummary,
  AiInsight,
} from "../types/financial";

// ─── Configuración base ──────────────────────────────────────────────────────
// const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:3000/api";

/** Utilidad para simular latencia de red */
function delay<T>(data: T, ms = 1000): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms));
}

/**
 * Obtiene las métricas principales del dashboard (KPIs).
 * TODO: Reemplazar por fetch(`${API_BASE}/dashboard/metrics`)
 */
export async function getMetrics(): Promise<DashboardMetrics> {
  return delay<DashboardMetrics>({
    ventas: {
      label: "Ventas",
      value: 284500,
      formattedValue: "$284,500",
      trend: "up",
      trendPercent: 12.3,
    },
    gastos: {
      label: "Gastos",
      value: 198200,
      formattedValue: "$198,200",
      trend: "down",
      trendPercent: 4.1,
    },
    utilidad: {
      label: "Utilidad",
      value: 86300,
      formattedValue: "$86,300",
      trend: "up",
      trendPercent: 8.7,
    },
    flujoCaja: {
      label: "Flujo de Caja",
      value: 42150,
      formattedValue: "$42,150",
      trend: "neutral",
    },
    margen: {
      label: "Margen",
      value: 30.3,
      formattedValue: "30.3%",
      trend: "up",
      trendPercent: 2.1,
    },
  });
}

/**
 * Obtiene el resumen generado por IA.
 * TODO: Reemplazar por fetch(`${API_BASE}/dashboard/ai-summary`)
 */
export async function getAiSummary(): Promise<DashboardAiSummary> {
  return delay<DashboardAiSummary>({
    summary:
      "Tu negocio muestra una tendencia positiva este mes. Las ventas crecieron 12.3% y el margen se mantiene saludable en 30.3%. Sin embargo, hay una factura vencida que requiere atención inmediata para no comprometer tu flujo de caja de las próximas 2 semanas.",
    insights: [
      { id: "ins-1", text: "Envía un recordatorio de cobro a Cliente XYZ antes del viernes para recuperar $12,500." },
      { id: "ins-2", text: "Revisa el contrato de servicios externos; el incremento del 45% puede optimizarse." },
      { id: "ins-3", text: "Considera reservar 10% de la utilidad como colchón de emergencia." },
    ],
  });
}

/**
 * Obtiene las alertas tipo semáforo.
 * TODO: Reemplazar por fetch(`${API_BASE}/dashboard/alerts`)
 */
export async function getAlerts(): Promise<DashboardAlert[]> {
  return delay<DashboardAlert[]>([
    { id: "alert-1", severity: "high", title: "Factura vencida #1042", description: "Cliente XYZ adeuda $12,500 con 15 días de retraso." },
    { id: "alert-2", severity: "medium", title: "Gasto inusual detectado", description: "El gasto en servicios creció 45% vs. mes anterior." },
    { id: "alert-3", severity: "low", title: "Flujo de caja estable", description: "Tu liquidez proyectada a 30 días es positiva." },
  ]);
}

/**
 * Obtiene los insights / recomendaciones accionables.
 * TODO: Reemplazar por fetch(`${API_BASE}/dashboard/insights`)
 */
export async function getInsights(): Promise<AiInsight[]> {
  return delay<AiInsight[]>([
    { id: "ins-1", text: "Envía un recordatorio de cobro a Cliente XYZ antes del viernes para recuperar $12,500." },
    { id: "ins-2", text: "Revisa el contrato de servicios externos; el incremento del 45% puede optimizarse." },
    { id: "ins-3", text: "Considera reservar 10% de la utilidad como colchón de emergencia." },
  ]);
}
