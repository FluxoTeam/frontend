import type { CashFlowForecast, RiskLevel } from "../types/financial";

// ─── Configuración base ──────────────────────────────────────────────────────
// const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:3000/api";

/** Utilidad para simular latencia de red */
function delay<T>(data: T, ms = 1000): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms));
}

/**
 * Obtiene el pronóstico completo de flujo de caja a 30 días.
 * TODO: Reemplazar por fetch(`${API_BASE}/cash-flow`)
 */
export async function getCashFlow(): Promise<CashFlowForecast> {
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

/**
 * Obtiene únicamente el nivel de riesgo de liquidez.
 * TODO: Reemplazar por fetch(`${API_BASE}/cash-flow/risk`)
 */
export async function getRiskLevel(): Promise<{ riskLevel: RiskLevel; explanation: string }> {
  return delay({
    riskLevel: "Medio" as RiskLevel,
    explanation: "Riesgo medio debido a una factura pendiente de cobro que podría afectar la liquidez en las próximas 2 semanas.",
  }, 600);
}
