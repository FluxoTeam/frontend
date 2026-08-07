import type { ChatMessage, SendMessageRequest, SendMessageResponse } from "../types/chat";

// ─── Configuración base ──────────────────────────────────────────────────────
// const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:3000/api";

/** Utilidad para simular latencia de red */
function delay<T>(data: T, ms = 1200): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms));
}

/** Respuestas simuladas del CFO IA según palabras clave */
const MOCK_RESPONSES: Record<string, string> = {
  flujo: "Tu flujo de caja proyectado a 30 días muestra un balance positivo de $42,150. Sin embargo, si la factura #1042 de $12,500 no se cobra esta semana, podrías enfrentar un déficit temporal alrededor del día 18.",
  gasto: "Tus gastos operativos del mes suman $198,200 MXN. El rubro de servicios externos creció un 45% respecto al mes anterior. Te recomiendo revisar ese contrato para identificar oportunidades de ahorro.",
  venta: "Las ventas de este mes alcanzaron $284,500 MXN, un crecimiento del 12.3% respecto al periodo anterior. El canal digital representa el 40% del ingreso total.",
  cobranza: "Tienes 1 factura vencida por $12,500 con 15 días de retraso (Cliente XYZ). Te sugiero enviar un recordatorio formal hoy para mantener tu liquidez estable.",
  margen: "Tu margen operativo actual es de 30.3%, lo cual es saludable para tu industria. Para mejorarlo, enfócate en reducir los gastos de servicios externos que crecieron este mes.",
};

const DEFAULT_RESPONSE = "Basándome en tus datos financieros actuales, tu negocio muestra indicadores saludables. ¿Hay algo específico sobre tus finanzas que te gustaría analizar? Puedo ayudarte con flujo de caja, gastos, ventas, cobranza o márgenes.";

function generateMockReply(userMessage: string): string {
  const lower = userMessage.toLowerCase();
  for (const [keyword, response] of Object.entries(MOCK_RESPONSES)) {
    if (lower.includes(keyword)) return response;
  }
  return DEFAULT_RESPONSE;
}

// ─── Servicio de Chat IA ──────────────────────────────────────────────────────

/**
 * Envía un mensaje al CFO IA manteniendo el contexto de la conversación.
 * TODO: Reemplazar por fetch(`${API_BASE}/chat/send`, { body: JSON.stringify(request) })
 */
export async function sendMessage(request: SendMessageRequest): Promise<SendMessageResponse> {
  if (!request.message.trim()) {
    throw new Error("El mensaje no puede estar vacío.");
  }

  const reply: ChatMessage = {
    id: `msg-${Date.now()}`,
    role: "assistant",
    content: generateMockReply(request.message),
    timestamp: new Date().toISOString(),
  };

  return delay<SendMessageResponse>({ reply });
}
