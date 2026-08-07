import { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Alert,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import SmartToyIcon from "@mui/icons-material/SmartToy";

import { getCashFlowForecast } from "../../services/financialService";
import type { CashFlowForecast, RiskLevel } from "../../types/financial";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getRiskColor(level: RiskLevel): "success" | "warning" | "error" {
  switch (level) {
    case "Bajo":
      return "success";
    case "Medio":
      return "warning";
    case "Alto":
      return "error";
  }
}

function formatCurrency(value: number): string {
  return value.toLocaleString("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 });
}

// ─── Componente Principal ─────────────────────────────────────────────────────

export default function FlujoCaja() {
  const [data, setData] = useState<CashFlowForecast | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const forecast = await getCashFlowForecast();
        setData(forecast);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error al cargar el flujo de caja.");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", py: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ m: 2 }}>
        {error}
      </Alert>
    );
  }

  if (!data) return null;

  return (
    <Box>
      {/* ─── Tarjetas superiores: Saldo + Riesgo ─────────────────────────── */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {/* Saldo actual */}
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                <AccountBalanceWalletIcon color="primary" />
                <Typography variant="body2" color="text.secondary">
                  Saldo Actual
                </Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 700 }}>
                {data.formattedBalance}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Nivel de riesgo */}
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Nivel de Riesgo de Liquidez
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                {/* Indicador visual */}
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    bgcolor: `${getRiskColor(data.riskLevel)}.main`,
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: "0.75rem",
                  }}
                >
                  {data.riskLevel}
                </Box>
                <Box>
                  <Chip
                    label={data.riskLevel}
                    color={getRiskColor(data.riskLevel)}
                    size="medium"
                  />
                  <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.5 }}>
                    Basado en proyección a 30 días
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* ─── Explicación IA ──────────────────────────────────────────────── */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
            <SmartToyIcon color="primary" />
            <Typography variant="h6">Análisis de la IA</Typography>
          </Box>
          <Box
            sx={{
              bgcolor: "rgba(27,42,74,0.04)",
              borderRadius: 2,
              p: 2,
            }}
          >
            <Typography variant="body1">{data.aiExplanation}</Typography>
          </Box>
        </CardContent>
      </Card>

      {/* ─── Tabla de Pronóstico a 30 días ───────────────────────────────── */}
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Pronóstico a 30 días
          </Typography>
          <Divider sx={{ mb: 2 }} />

          <TableContainer sx={{ maxHeight: 420 }}>
            <Table stickyHeader size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Fecha</TableCell>
                  <TableCell align="right">Ingresos</TableCell>
                  <TableCell align="right">Egresos</TableCell>
                  <TableCell align="right">Balance</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data.forecast.map((day) => (
                  <TableRow key={day.date}>
                    <TableCell>{day.date}</TableCell>
                    <TableCell align="right" sx={{ color: "success.main" }}>
                      {formatCurrency(day.inflow)}
                    </TableCell>
                    <TableCell align="right" sx={{ color: "error.main" }}>
                      {formatCurrency(day.outflow)}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{ fontWeight: 600, color: day.balance >= 0 ? "success.main" : "error.main" }}
                    >
                      {formatCurrency(day.balance)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
}
