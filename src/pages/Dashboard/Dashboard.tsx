import { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  CircularProgress,
  Alert,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import TrendingFlatIcon from "@mui/icons-material/TrendingFlat";
import ErrorIcon from "@mui/icons-material/Error";
import WarningIcon from "@mui/icons-material/Warning";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import LightbulbIcon from "@mui/icons-material/Lightbulb";

import { getMetrics, getAiSummary, getAlerts, getInsights } from "../../services/dashboardService";
import type {
  DashboardMetrics,
  DashboardAlert,
  DashboardAiSummary,
  AiInsight,
  KpiMetric,
  AlertSeverity,
} from "../../types/financial";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getTrendIcon(trend?: string) {
  if (trend === "up") return <TrendingUpIcon fontSize="small" color="success" />;
  if (trend === "down") return <TrendingDownIcon fontSize="small" color="error" />;
  return <TrendingFlatIcon fontSize="small" color="disabled" />;
}

function getAlertIcon(severity: AlertSeverity) {
  switch (severity) {
    case "high":
      return <ErrorIcon sx={{ color: "error.main" }} />;
    case "medium":
      return <WarningIcon sx={{ color: "warning.main" }} />;
    case "low":
      return <CheckCircleIcon sx={{ color: "success.main" }} />;
  }
}

function getAlertColor(severity: AlertSeverity): "error" | "warning" | "success" {
  switch (severity) {
    case "high":
      return "error";
    case "medium":
      return "warning";
    case "low":
      return "success";
  }
}

// ─── KPI Card ─────────────────────────────────────────────────────────────────

function KpiCard({ metric }: { metric: KpiMetric }) {
  return (
    <Card sx={{ height: "100%" }}>
      <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          {metric.label}
        </Typography>
        <Typography variant="h5" sx={{ fontWeight: 700, fontSize: { xs: "1.25rem", sm: "1.5rem" } }}>
          {metric.formattedValue}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mt: 1 }}>
          {getTrendIcon(metric.trend)}
          {metric.trendPercent !== undefined && (
            <Typography
              variant="caption"
              color={metric.trend === "up" ? "success.main" : metric.trend === "down" ? "error.main" : "text.secondary"}
            >
              {metric.trend === "down" ? "-" : "+"}
              {metric.trendPercent}%
            </Typography>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}

// ─── Componente Principal ─────────────────────────────────────────────────────

export default function Dashboard() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [alerts, setAlerts] = useState<DashboardAlert[]>([]);
  const [aiSummary, setAiSummary] = useState<DashboardAiSummary | null>(null);
  const [insights, setInsights] = useState<AiInsight[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const [metricsData, alertsData, aiData, insightsData] = await Promise.all([
          getMetrics(),
          getAlerts(),
          getAiSummary(),
          getInsights(),
        ]);
        setMetrics(metricsData);
        setAlerts(alertsData);
        setAiSummary(aiData);
        setInsights(insightsData);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error al cargar el dashboard.");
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
    return <Alert severity="error" sx={{ m: 2 }}>{error}</Alert>;
  }

  const kpiList: KpiMetric[] = metrics
    ? [metrics.ventas, metrics.gastos, metrics.utilidad, metrics.flujoCaja, metrics.margen]
    : [];

  return (
    <Box>
      {/* ─── KPI Cards ──────────────────────────────────────────────────── */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {kpiList.map((kpi) => (
          <Grid key={kpi.label} size={{ xs: 6, sm: 4, md: 2.4 }}>
            <KpiCard metric={kpi} />
          </Grid>
        ))}
      </Grid>

      {/* ─── Body: AI Summary + Alerts ──────────────────────────────────── */}
      <Grid container spacing={3}>
        {/* Resumen IA (Paper destacado) */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2.5, sm: 3 },
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 3,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <SmartToyIcon color="primary" />
              <Typography variant="h6">Resumen IA</Typography>
            </Box>

            {/* Burbuja estilo chat */}
            <Box
              sx={{
                bgcolor: "rgba(27,42,74,0.04)",
                borderRadius: 2,
                p: { xs: 2, sm: 2.5 },
                mb: 3,
              }}
            >
              <Typography variant="body1" sx={{ lineHeight: 1.7 }}>
                {aiSummary?.summary}
              </Typography>
            </Box>

            <Divider sx={{ mb: 2 }} />

            {/* Insights accionables */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
              <LightbulbIcon sx={{ color: "warning.main" }} />
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                Recomendaciones
              </Typography>
            </Box>

            <List dense disablePadding>
              {(insights.length > 0 ? insights : aiSummary?.insights ?? []).map((insight) => (
                <ListItem key={insight.id} sx={{ pl: 0, py: 0.5 }}>
                  <ListItemIcon sx={{ minWidth: 28 }}>
                    <Box
                      sx={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        bgcolor: "secondary.main",
                      }}
                    />
                  </ListItemIcon>
                  <ListItemText
                    primary={insight.text}
                    slotProps={{ primary: { sx: { fontSize: { xs: "0.85rem", sm: "0.9rem" } } } }}
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* Alertas Semáforo */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ height: "100%" }}>
            <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Alertas
              </Typography>

              {alerts.map((alert) => (
                <Box
                  key={alert.id}
                  sx={{
                    display: "flex",
                    gap: 1.5,
                    alignItems: "flex-start",
                    mb: 2,
                    p: { xs: 1.5, sm: 2 },
                    borderRadius: 1.5,
                    bgcolor: "background.default",
                  }}
                >
                  {getAlertIcon(alert.severity)}
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5, flexWrap: "wrap" }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {alert.title}
                      </Typography>
                      {!isMobile && (
                        <Chip
                          label={alert.severity === "high" ? "Alto" : alert.severity === "medium" ? "Medio" : "Bajo"}
                          color={getAlertColor(alert.severity)}
                          size="small"
                          variant="outlined"
                        />
                      )}
                    </Box>
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: "0.8rem", sm: "0.875rem" } }}>
                      {alert.description}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
