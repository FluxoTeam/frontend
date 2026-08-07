import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Divider,
  MenuItem,
  Tab,
  Tabs,
  TextField,
  Typography,
  Stack,
  Alert,
} from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";

import { logout } from "../../services/authService";

// ─── Tab Panel ────────────────────────────────────────────────────────────────

interface TabPanelProps {
  children: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel({ children, value, index }: TabPanelProps) {
  if (value !== index) return null;
  return <Box sx={{ pt: 3 }}>{children}</Box>;
}

// ─── Componente Principal ─────────────────────────────────────────────────────

export default function Configuracion() {
  const navigate = useNavigate();
  const [tab, setTab] = useState(0);
  const [loggingOut, setLoggingOut] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
      navigate("/auth");
    } catch {
      setLoggingOut(false);
    }
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <Box>
      {saved && (
        <Alert severity="success" sx={{ mb: 2 }}>
          Cambios guardados correctamente.
        </Alert>
      )}

      <Card>
        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
          <Tabs
            value={tab}
            onChange={(_, v) => setTab(v)}
            variant="scrollable"
            scrollButtons="auto"
            aria-label="Secciones de configuración"
          >
            <Tab label="Empresa" />
            <Tab label="Usuario" />
            <Tab label="Integraciones" />
          </Tabs>

          {/* ─── Tab: Empresa ─────────────────────────────────────────────── */}
          <TabPanel value={tab} index={0}>
            <Stack spacing={2.5} sx={{ maxWidth: 500 }}>
              <TextField label="Nombre de la empresa" fullWidth defaultValue="Mi Empresa S.A." />
              <TextField label="Tipo de negocio" fullWidth select defaultValue="Servicios">
                <MenuItem value="Comercio">Comercio</MenuItem>
                <MenuItem value="Servicios">Servicios</MenuItem>
                <MenuItem value="Manufactura">Manufactura</MenuItem>
                <MenuItem value="Tecnología">Tecnología</MenuItem>
                <MenuItem value="Otro">Otro</MenuItem>
              </TextField>
              <TextField label="Ciudad" fullWidth defaultValue="Ciudad de México" />
              <TextField label="Moneda" fullWidth select defaultValue="MXN">
                <MenuItem value="MXN">MXN</MenuItem>
                <MenuItem value="USD">USD</MenuItem>
                <MenuItem value="COP">COP</MenuItem>
                <MenuItem value="EUR">EUR</MenuItem>
              </TextField>
              <Button variant="contained" onClick={handleSave} sx={{ alignSelf: "flex-start" }}>
                Guardar cambios
              </Button>
            </Stack>
          </TabPanel>

          {/* ─── Tab: Usuario ─────────────────────────────────────────────── */}
          <TabPanel value={tab} index={1}>
            <Stack spacing={2.5} sx={{ maxWidth: 500 }}>
              <TextField label="Nombre completo" fullWidth defaultValue="Usuario Demo" />
              <TextField label="Correo electrónico" fullWidth defaultValue="usuario@demo.com" disabled />
              <TextField label="Teléfono" fullWidth defaultValue="+52 555 123 4567" />
              <Button variant="contained" onClick={handleSave} sx={{ alignSelf: "flex-start" }}>
                Guardar cambios
              </Button>
            </Stack>
          </TabPanel>

          {/* ─── Tab: Integraciones ───────────────────────────────────────── */}
          <TabPanel value={tab} index={2}>
            <Stack spacing={2.5} sx={{ maxWidth: 500 }}>
              <Typography variant="body2" color="text.secondary">
                Conecta tus herramientas para automatizar la importación de datos financieros.
              </Typography>
              <Card variant="outlined">
                <CardContent sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Box>
                    <Typography variant="subtitle2">Google Sheets</Typography>
                    <Typography variant="caption" color="text.secondary">
                      Importa datos desde hojas de cálculo
                    </Typography>
                  </Box>
                  <Button variant="outlined" size="small">
                    Conectar
                  </Button>
                </CardContent>
              </Card>
              <Card variant="outlined">
                <CardContent sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Box>
                    <Typography variant="subtitle2">Banco (Open Banking)</Typography>
                    <Typography variant="caption" color="text.secondary">
                      Sincroniza movimientos bancarios
                    </Typography>
                  </Box>
                  <Button variant="outlined" size="small">
                    Conectar
                  </Button>
                </CardContent>
              </Card>
              <Card variant="outlined">
                <CardContent sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Box>
                    <Typography variant="subtitle2">Facturación electrónica</Typography>
                    <Typography variant="caption" color="text.secondary">
                      Importa CFDIs automáticamente
                    </Typography>
                  </Box>
                  <Button variant="outlined" size="small">
                    Conectar
                  </Button>
                </CardContent>
              </Card>
            </Stack>
          </TabPanel>

          <Divider sx={{ mt: 4, mb: 3 }} />

          {/* ─── Cerrar sesión ─────────────────────────────────────────────── */}
          <Button
            variant="outlined"
            color="error"
            startIcon={loggingOut ? <CircularProgress size={18} color="inherit" /> : <LogoutIcon />}
            onClick={handleLogout}
            disabled={loggingOut}
            size="large"
          >
            Cerrar sesión
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
