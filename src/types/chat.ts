// ─── Interfaces del módulo de chat IA ─────────────────────────────────────────

export type MessageRole = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: string;
}

export interface SendMessageRequest {
  message: string;
  history: ChatMessage[];
}

export interface SendMessageResponse {
  reply: ChatMessage;
}
