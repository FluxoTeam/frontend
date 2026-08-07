import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";

import { getInvoices, getReminderPreview, sendReminder } from "../../services/collectionService";
import type { Invoice, ReminderPreview } from "../../types/collection";

// ─── Componente Principal ─────────────────────────────────────────────────────

export default function Cobranza() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Modal state
  const [dialogOpen, setDialogOpen] = useState(false);
  const [preview, setPreview] = useState<ReminderPreview | null>(null);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getInvoices();
        setInvoices(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error al cargar facturas.");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const handleOpenReminder = async (invoiceId: string) => {
    setDialogOpen(true);
    setPreviewLoading(true);
    setPreview(null);
    setSuccessMsg(null);
    try {
      const data = await getReminderPreview(invoiceId);
      setPreview(data);
    } catch {
      setPreview(null);
    } finally {
      setPreviewLoading(false);
    }
  };

  const handleSendReminder = async () => {
    if (!preview) return;
    setSending(true);
    try {
      const result = await sendReminder(preview.invoiceId);
      setSuccessMsg(result.message);
      setTimeout(() => setDialogOpen(false), 1500);
    } catch {
      setSuccessMsg("Error al enviar el recordatorio.");
    } finally {
      setSending(false);
    }
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setPreview(null);
    setSuccessMsg(null);
  };

  function getStatusChip(invoice: Invoice) {
    if (invoice.status === "vencida") {
      return <Chip label={`Vencida (${invoice.daysOverdue}d)`} color="error" size="small" />;
    }
    if (invoice.status === "por_vencer") {
      return <Chip label="Por vencer" color="warning" size="small" />;
    }
    return <Chip label="Pagada" color="success" size="small" />;
  }

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <Alert severity="error" sx={{ m: 2 }}>{error}</Alert>;
  }

  return (
    <Box>
      <Card>
        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Facturas Pendientes
          </Typography>

          {isMobile ? (
            /* ─── Vista Mobile: Cards ─────────────────────────────────────── */
            <Box>
              {invoices.map((inv) => (
                <Card key={inv.id} variant="outlined" sx={{ mb: 1.5 }}>
                  <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1 }}>
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          {inv.client}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {inv.id} • Vence: {inv.dueDate}
                        </Typography>
                      </Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                        {inv.formattedAmount}
                      </Typography>
                    </Box>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: 1.5 }}>
                      {getStatusChip(inv)}
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<SendIcon />}
                        onClick={() => handleOpenReminder(inv.id)}
                        disabled={inv.status === "pagada"}
                      >
                        Recordatorio
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              ))}
            </Box>
          ) : (
            /* ─── Vista Desktop: Table ────────────────────────────────────── */
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Factura</TableCell>
                    <TableCell>Cliente</TableCell>
                    <TableCell align="right">Monto</TableCell>
                    <TableCell>Vencimiento</TableCell>
                    <TableCell>Estado</TableCell>
                    <TableCell align="center">Acción</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {invoices.map((inv) => (
                    <TableRow key={inv.id}>
                      <TableCell>{inv.id}</TableCell>
                      <TableCell>{inv.client}</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 600 }}>
                        {inv.formattedAmount}
                      </TableCell>
                      <TableCell>{inv.dueDate}</TableCell>
                      <TableCell>{getStatusChip(inv)}</TableCell>
                      <TableCell align="center">
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<SendIcon />}
                          onClick={() => handleOpenReminder(inv.id)}
                          disabled={inv.status === "pagada"}
                        >
                          Enviar recordatorio
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>

      {/* ─── Dialog fullscreen en mobile ─────────────────────────────────── */}
      <Dialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        maxWidth="sm"
        fullWidth
        fullScreen={isMobile}
      >
        <DialogTitle>Vista previa del recordatorio</DialogTitle>
        <DialogContent dividers>
          {previewLoading && (
            <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
              <CircularProgress />
            </Box>
          )}

          {!previewLoading && preview && !successMsg && (
            <Box>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Para: {preview.client}
              </Typography>
              <Typography variant="subtitle2" sx={{ mb: 2 }}>
                Asunto: {preview.subject}
              </Typography>
              <Box
                sx={{
                  bgcolor: "background.default",
                  borderRadius: 1.5,
                  p: 2,
                  whiteSpace: "pre-wrap",
                }}
              >
                <Typography variant="body2">{preview.body}</Typography>
              </Box>
            </Box>
          )}

          {successMsg && (
            <Alert severity="success" sx={{ mt: 1 }}>
              {successMsg}
            </Alert>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleCloseDialog} disabled={sending} size="large">
            Cancelar
          </Button>
          <Button
            variant="contained"
            onClick={handleSendReminder}
            disabled={previewLoading || sending || !!successMsg}
            startIcon={sending ? <CircularProgress size={16} color="inherit" /> : <SendIcon />}
            size="large"
          >
            Confirmar envío
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
