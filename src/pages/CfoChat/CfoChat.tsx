import { useState, useRef, useEffect, type FormEvent } from "react";
import {
  Box,
  Card,
  IconButton,
  InputAdornment,
  List,
  ListItem,
  TextField,
  Typography,
  CircularProgress,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import PersonIcon from "@mui/icons-material/Person";

import { sendMessage } from "../../services/chatService";
import type { ChatMessage } from "../../types/chat";

// ─── Componente Principal ─────────────────────────────────────────────────────

export default function CfoChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "msg-welcome",
      role: "assistant",
      content: "¡Hola! Soy tu CFO virtual. Puedo ayudarte con análisis de flujo de caja, gastos, ventas, cobranza y márgenes. ¿En qué puedo ayudarte hoy?",
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: trimmed,
      timestamp: new Date().toISOString(),
    };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const { reply } = await sendMessage({ message: trimmed, history: updatedMessages });
      setMessages((prev) => [...prev, reply]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-err-${Date.now()}`,
          role: "assistant",
          content: "Lo siento, hubo un error al procesar tu consulta. Intenta de nuevo.",
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: { xs: "calc(100vh - 72px)", md: "calc(100vh - 88px)" },
      }}
    >
      {/* ─── Mensajes (scrollable) ─────────────────────────────────────── */}
      <Card sx={{ flex: 1, overflow: "auto", mb: 2, p: 0, borderRadius: 2 }}>
        <List sx={{ p: { xs: 1.5, sm: 2 } }}>
          {messages.map((msg) => (
            <ListItem
              key={msg.id}
              sx={{
                display: "flex",
                justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
                alignItems: "flex-start",
                px: 0,
                py: 0.5,
              }}
            >
              {msg.role === "assistant" && (
                <Box
                  sx={{
                    width: { xs: 28, sm: 32 },
                    height: { xs: 28, sm: 32 },
                    borderRadius: "50%",
                    bgcolor: "primary.main",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mr: 1,
                    mt: 0.5,
                    flexShrink: 0,
                  }}
                >
                  <SmartToyIcon sx={{ color: "#fff", fontSize: { xs: 16, sm: 18 } }} />
                </Box>
              )}

              <Box
                sx={{
                  maxWidth: { xs: "80%", sm: "70%" },
                  bgcolor: msg.role === "user" ? "primary.main" : "rgba(27,42,74,0.06)",
                  color: msg.role === "user" ? "primary.contrastText" : "text.primary",
                  borderRadius: 2,
                  px: 2,
                  py: 1.5,
                }}
              >
                <Typography variant="body2" sx={{ whiteSpace: "pre-wrap", fontSize: { xs: "0.85rem", sm: "0.875rem" } }}>
                  {msg.content}
                </Typography>
              </Box>

              {msg.role === "user" && (
                <Box
                  sx={{
                    width: { xs: 28, sm: 32 },
                    height: { xs: 28, sm: 32 },
                    borderRadius: "50%",
                    bgcolor: "secondary.main",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    ml: 1,
                    mt: 0.5,
                    flexShrink: 0,
                  }}
                >
                  <PersonIcon sx={{ color: "#fff", fontSize: { xs: 16, sm: 18 } }} />
                </Box>
              )}
            </ListItem>
          ))}

          {loading && (
            <ListItem sx={{ px: 0, py: 0.5 }}>
              <Box
                sx={{
                  width: { xs: 28, sm: 32 },
                  height: { xs: 28, sm: 32 },
                  borderRadius: "50%",
                  bgcolor: "primary.main",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mr: 1,
                  flexShrink: 0,
                }}
              >
                <SmartToyIcon sx={{ color: "#fff", fontSize: { xs: 16, sm: 18 } }} />
              </Box>
              <Box sx={{ bgcolor: "rgba(27,42,74,0.06)", borderRadius: 2, px: 2, py: 1.5 }}>
                <CircularProgress size={16} />
              </Box>
            </ListItem>
          )}

          <div ref={messagesEndRef} />
        </List>
      </Card>

      {/* ─── Input fijado abajo ────────────────────────────────────────── */}
      <Box
        component="form"
        onSubmit={handleSend}
        sx={{ flexShrink: 0, pb: { xs: 1, sm: 0 } }}
      >
        <TextField
          fullWidth
          placeholder="Escribe tu pregunta financiera..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    type="submit"
                    disabled={!input.trim() || loading}
                    color="primary"
                    aria-label="Enviar mensaje"
                    sx={{ minWidth: 44, minHeight: 44 }}
                  >
                    <SendIcon />
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />
      </Box>
    </Box>
  );
}
