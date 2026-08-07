import type {
  DashboardMetrics,
  DashboardAlert,
  DashboardAiSummary,
  CashFlowForecast,
} from "../types/financial";

// ─── Configuración base (cambiar cuando exista el backend real) ───────────────
// const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:3000/api";

/** Utilidad para simular latencia de red */
function delay<T>(data: T, ms = 1000): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms));
}

// ─── Servicio Financiero ──────────────────────────────────────────────────────

/**
 * Obtiene las métricas principales del dashboard (KPIs).
 * TODO: Reemplazar por fetch(`${API_BASE}/dashboard/metrics`)
 */
export async function getDashboardMetrics(): Promise<DashboardMetrics> {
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
 * Obtiene las alertas tipo semáforo del dashboard.
 * TODO: Reemplazar por fetch(`${API_BASE}/dashboard/alerts`)
 */
export async function getDashboardAlerts(): Promise<DashboardAlert[]> {
  return delay<DashboardAlert[]>([
    {
      id: "alert-1",
      severity: "high",
      title: "Factura vencida #1042",
      description: "Cliente XYZ adeuda $12,500 con 15 días de retraso.",
    },
    {
      id: "alert-2",
      severity: "medium",
      title: "Gasto inusual detectado",
      description: "El gasto en servicios creció 45% vs. mes anterior.",
    },
    {
      id: "alert-3",
      severity: "low",
      title: "Flujo de caja estable",
      description: "Tu liquidez proyectada a 30 días es positiva.",
    },
  ]);
}

/**
 * Obtiene el resumen generado por IA y los insights accionables.
 * TODO: Reemplazar por fetch(`${API_BASE}/dashboard/ai-summary`)
 */
export async function getDashboardAiSummary(): Promise<DashboardAiSummary> {
  return delay<DashboardAiSummary>({
    summary:
      "Tu negocio muestra una tendencia positiva este mes. Las ventas crecieron 12.3% y el margen se mantiene saludable en 30.3%. Sin embargo, hay una factura vencida que requiere atención inmediata para no comprometer tu flujo de caja de las próximas 2 semanas.",
    insights: [
      {
        id: "ins-1",
        text: "Envía un recordatorio de cobro a Cliente XYZ antes del viernes para recuperar $12,500.",
      },
      {
        id: "ins-2",
        text: "Revisa el contrato de servicios externos; el incremento del 45% puede optimizarse.",
      },
      {
        id: "ins-3",
        text: "Considera reservar 10% de la utilidad como colchón de emergencia.",
      },
    ],
  });
}

/**
 * Obtiene el pronóstico de flujo de caja a 30 días.
 * TODO: Reemplazar por fetch(`${API_BASE}/cash-flow/forecast`)
 */
export async function getCashFlowForecast(): Promise<CashFlowForecast> {
  const today = new Date();
  const forecast = Array.from({ length: 30 }, (_, i) => {
    const date = new Date(today);
    date.setDate(date.getDate() + i);
    const inflow = Math.round(5000 + Math.random() * 10000);
    const outflow = Math.round(4000 + Math.random() * 8000);
    return {
      date: date.toISOString().split("T")[0],
      inflow,
      outflow,
      balance: inflow - outflow,
    };
  });

  return delay<CashFlowForecast>({
    currentBalance: 42150,
    formattedBalance: "$42,150",
    riskLevel: "Medio",
    forecast,
    aiExplanation:
      "Tu flujo de caja actual es moderado. Tienes liquidez suficiente para cubrir los próximos 15 días de operación, pero una factura pendiente de $12,500 podría generar un déficit temporal en la semana 3 si no se cobra. Recomiendo priorizar la cobranza y diferir gastos no esenciales.",
  });
}
