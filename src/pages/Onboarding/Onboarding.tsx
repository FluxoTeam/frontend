import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  TextField,
  Typography,
  Alert,
  CircularProgress,
  Paper,
  MenuItem,
  Stack,
} from "@mui/material";
import { saveCompanyData } from "../../services/onboardingService";
import type { OnboardingData } from "../../types/auth";

const BUSINESS_TYPES = [
  "Comercio",
  "Servicios",
  "Manufactura",
  "Tecnología",
  "Alimentos",
  "Salud",
  "Otro",
];

const CURRENCIES = ["MXN", "USD", "COP", "ARS", "PEN", "CLP", "EUR"];

export default function Onboarding() {
  const navigate = useNavigate();

  const [form, setForm] = useState<OnboardingData>({
    companyName: "",
    businessType: "",
    employees: 1,
    city: "",
    currency: "MXN",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (field: keyof OnboardingData, value: string | number) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await saveCompanyData(form);
      navigate("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al guardar los datos.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "background.default",
        px: { xs: 2, sm: 3 },
        py: 4,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, sm: 4 },
          width: "100%",
          maxWidth: 500,
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
        }}
      >
        <Typography variant="h4" sx={{ textAlign: "center", mb: 0.5 }}>
          Configura tu empresa
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center", mb: 3 }}>
          Cuéntanos sobre tu negocio para personalizar tu experiencia
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Stack spacing={2.5}>
            <TextField
              label="Nombre de la empresa"
              fullWidth
              required
              value={form.companyName}
              onChange={(e) => handleChange("companyName", e.target.value)}
              disabled={loading}
            />

            <TextField
              label="Tipo de negocio"
              fullWidth
              required
              select
              value={form.businessType}
              onChange={(e) => handleChange("businessType", e.target.value)}
              disabled={loading}
            >
              {BUSINESS_TYPES.map((type) => (
                <MenuItem key={type} value={type}>
                  {type}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              label="Número de empleados"
              type="number"
              fullWidth
              required
              value={form.employees}
              onChange={(e) => handleChange("employees", Number(e.target.value))}
              disabled={loading}
              slotProps={{ htmlInput: { min: 1 } }}
            />

            <TextField
              label="Ciudad"
              fullWidth
              required
              value={form.city}
              onChange={(e) => handleChange("city", e.target.value)}
              disabled={loading}
            />

            <TextField
              label="Moneda"
              fullWidth
              required
              select
              value={form.currency}
              onChange={(e) => handleChange("currency", e.target.value)}
              disabled={loading}
            >
              {CURRENCIES.map((cur) => (
                <MenuItem key={cur} value={cur}>
                  {cur}
                </MenuItem>
              ))}
            </TextField>
          </Stack>

          <Button
            type="submit"
            variant="contained"
            color="secondary"
            fullWidth
            size="large"
            disabled={loading}
            sx={{ mt: 4 }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : "Comenzar análisis"}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}
