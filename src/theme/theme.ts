import { createTheme } from "@mui/material/styles";

/**
 * CFO AI – Sistema de Diseño
 *
 * Paleta basada en psicología del color para finanzas:
 * - Primario (Azul Pizarra): confianza, seguridad, profesionalismo.
 * - Secundario (Verde Esmeralda): crecimiento, salud financiera, acciones positivas.
 * - Error (Carmesí): facturas vencidas, riesgo alto.
 * - Warning (Ámbar): advertencias, riesgo medio.
 * - Success (Verde): métricas positivas confirmadas.
 * - Fondo gris claro + tarjetas blancas: reduce fatiga visual.
 */

const theme = createTheme({
  palette: {
    primary: {
      main: "#1B2A4A", // Azul Pizarra / Marino
      light: "#3D5A80",
      dark: "#0D1B2A",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#2E7D5B", // Verde Esmeralda
      light: "#4CAF82",
      dark: "#1B5E3B",
      contrastText: "#FFFFFF",
    },
    error: {
      main: "#C62828", // Carmesí – riesgo alto
      light: "#EF5350",
      dark: "#8E0000",
      contrastText: "#FFFFFF",
    },
    warning: {
      main: "#F9A825", // Ámbar – riesgo medio
      light: "#FFD54F",
      dark: "#C17900",
      contrastText: "#1B2A4A",
    },
    success: {
      main: "#2E7D32",
      light: "#60AD5E",
      dark: "#005005",
      contrastText: "#FFFFFF",
    },
    background: {
      default: "#F8F9FA", // Gris muy claro – fondo general
      paper: "#FFFFFF", // Blanco puro – tarjetas/surfaces
    },
    text: {
      primary: "#1B2A4A",
      secondary: "#4A5568",
    },
  },
  typography: {
    fontFamily: "'Inter', 'Roboto', 'Helvetica Neue', Arial, sans-serif",
    fontSize: 14, // base rem = 16px en html; MUI usa 14 internamente
    htmlFontSize: 16,
    h1: { fontWeight: 700, fontSize: "2rem" },
    h2: { fontWeight: 700, fontSize: "1.75rem" },
    h3: { fontWeight: 600, fontSize: "1.5rem" },
    h4: { fontWeight: 600, fontSize: "1.25rem" },
    h5: { fontWeight: 600, fontSize: "1.125rem" },
    h6: { fontWeight: 600, fontSize: "1rem" },
    body1: { fontSize: "1rem", lineHeight: 1.6 },
    body2: { fontSize: "0.875rem", lineHeight: 1.5 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          minHeight: 44, // Área táctil mínima 44px
          paddingInline: 20,
          borderRadius: 8,
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          minWidth: 44,
          minHeight: 44,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: "0 1px 4px rgba(27,42,74,0.08)",
        },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          minHeight: 44,
          borderRadius: 8,
        },
      },
    },
  },
});

export default theme;
