import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider, CssBaseline } from "@mui/material";

import theme from "./theme/theme";
import DashboardLayout from "./layouts/DashboardLayout";

import Auth from "./pages/Auth/Auth";
import Onboarding from "./pages/Onboarding/Onboarding";
import Dashboard from "./pages/Dashboard/Dashboard";
import Archivos from "./pages/Archivos/Archivos";
import CfoChat from "./pages/CfoChat/CfoChat";
import FlujoCaja from "./pages/FlujoCaja/FlujoCaja";
import Cobranza from "./pages/Cobranza/Cobranza";
import Configuracion from "./pages/Configuracion/Configuracion";

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          {/* Rutas públicas (sin layout) */}
          <Route path="/auth/*" element={<Auth />} />
          <Route path="/onboarding" element={<Onboarding />} />

          {/* Rutas protegidas con DashboardLayout */}
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/archivos" element={<Archivos />} />
            <Route path="/cfo-chat" element={<CfoChat />} />
            <Route path="/flujo-caja" element={<FlujoCaja />} />
            <Route path="/cobranza" element={<Cobranza />} />
            <Route path="/configuracion" element={<Configuracion />} />
          </Route>

          {/* Redirect raíz al dashboard */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
