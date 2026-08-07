import type { OnboardingData, OnboardingResponse } from "../types/auth";

// ─── Configuración base ──────────────────────────────────────────────────────
// const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:3000/api";

/** Utilidad para simular latencia de red */
function delay<T>(data: T, ms = 1000): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms));
}

/**
 * Guarda los datos de onboarding del negocio.
 * TODO: Reemplazar por fetch(`${API_BASE}/onboarding`, { method: "POST", body: ... })
 */
export async function saveCompanyData(data: OnboardingData): Promise<OnboardingResponse> {
  if (!data.companyName || !data.businessType || !data.city || !data.currency) {
    throw new Error("Por favor completa todos los campos requeridos.");
  }

  return delay<OnboardingResponse>({
    success: true,
    message: "Datos guardados correctamente.",
  });
}
