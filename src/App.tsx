import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";

import Auth from "./pages/Auth/Auth";
import Onboarding from "./pages/Onboarding/Onboarding";
import Dashboard from "./pages/Dashboard/Dashboard";
import Archivos from "./pages/Archivos/Archivos";
import CfoChat from "./pages/CfoChat/CfoChat";
import FlujoCaja from "./pages/FlujoCaja/FlujoCaja";
import Cobranza from "./pages/Cobranza/Cobranza";
import Configuracion from "./pages/Configuracion/Configuracion";

const theme = createTheme();

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          <Route path="/auth" element={<Auth />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/archivos" element={<Archivos />} />
          <Route path="/cfo-chat" element={<CfoChat />} />
          <Route path="/flujo-caja" element={<FlujoCaja />} />
          <Route path="/cobranza" element={<Cobranza />} />
          <Route path="/configuracion" element={<Configuracion />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
