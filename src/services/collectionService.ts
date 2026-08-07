import type { Invoice, ReminderPreview, SendReminderResponse } from "../types/collection";

// ─── Configuración base ──────────────────────────────────────────────────────
// const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:3000/api";

/** Utilidad para simular latencia de red */
function delay<T>(data: T, ms = 1000): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms));
}

// ─── Datos mockeados ──────────────────────────────────────────────────────────

const MOCK_INVOICES: Invoice[] = [
  {
    id: "inv-1042",
    client: "Cliente XYZ S.A.",
    amount: 12500,
    formattedAmount: "$12,500",
    dueDate: "2026-07-22",
    daysOverdue: 16,
    status: "vencida",
  },
  {
    id: "inv-1038",
    client: "Distribuidora Norte",
    amount: 8750,
    formattedAmount: "$8,750",
    dueDate: "2026-07-28",
    daysOverdue: 10,
    status: "vencida",
  },
  {
    id: "inv-1051",
    client: "Tech Solutions MX",
    amount: 23000,
    formattedAmount: "$23,000",
    dueDate: "2026-08-05",
    daysOverdue: 2,
    status: "vencida",
  },
  {
    id: "inv-1055",
    client: "Café del Centro",
    amount: 4200,
    formattedAmount: "$4,200",
    dueDate: "2026-08-10",
    daysOverdue: 0,
    status: "por_vencer",
  },
];

// ─── Servicio de Cobranza ─────────────────────────────────────────────────────

/**
 * Obtiene las facturas pendientes / vencidas.
 * TODO: Reemplazar por fetch(`${API_BASE}/invoices?status=pending`)
 */
export async function getInvoices(): Promise<Invoice[]> {
  return delay<Invoice[]>(MOCK_INVOICES);
}

/**
 * Genera la vista previa del recordatorio que la IA creó para un cliente.
 * TODO: Reemplazar por fetch(`${API_BASE}/invoices/${invoiceId}/reminder-preview`)
 */
export async function getReminderPreview(invoiceId: string): Promise<ReminderPreview> {
  const invoice = MOCK_INVOICES.find((i) => i.id === invoiceId);
  const client = invoice?.client ?? "Cliente";
  const amount = invoice?.formattedAmount ?? "$0";

  return delay<ReminderPreview>({
    invoiceId,
    client,
    subject: `Recordatorio de pago - Factura ${invoiceId}`,
    body: `Estimado/a ${client},\n\nLe escribimos para recordarle que la factura ${invoiceId} por un monto de ${amount} se encuentra pendiente de pago.\n\nLe solicitamos amablemente realizar el pago a la brevedad para evitar cargos adicionales.\n\nQuedamos a su disposición para cualquier consulta.\n\nSaludos cordiales,\nEquipo de Cobranza - Fluxo`,
  });
}

/**
 * Confirma el envío del recordatorio al cliente.
 * TODO: Reemplazar por fetch(`${API_BASE}/invoices/${invoiceId}/send-reminder`, { method: "POST" })
 */
export async function sendReminder(invoiceId: string): Promise<SendReminderResponse> {
  return delay<SendReminderResponse>({
    success: true,
    message: `Recordatorio enviado exitosamente para la factura ${invoiceId}.`,
  });
}
