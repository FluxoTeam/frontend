// ─── Interfaces del módulo de cobranza ────────────────────────────────────────

export type InvoiceStatus = "vencida" | "por_vencer" | "pagada";

export interface Invoice {
  id: string;
  client: string;
  amount: number;
  formattedAmount: string;
  dueDate: string;
  daysOverdue: number;
  status: InvoiceStatus;
}

export interface ReminderPreview {
  invoiceId: string;
  client: string;
  subject: string;
  body: string;
}

export interface SendReminderResponse {
  success: boolean;
  message: string;
}
