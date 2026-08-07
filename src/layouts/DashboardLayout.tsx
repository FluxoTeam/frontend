import { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  AppBar,
  Box,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
  Avatar,
  Tooltip,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/Dashboard";
import DescriptionIcon from "@mui/icons-material/Description";
import ChatIcon from "@mui/icons-material/Chat";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import SettingsIcon from "@mui/icons-material/Settings";

// ─── Configuración del Sidebar ────────────────────────────────────────────────
const drawerWidth = 240;

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", path: "/dashboard", icon: <DashboardIcon /> },
  { label: "Archivos", path: "/archivos", icon: <DescriptionIcon /> },
  { label: "CFO Chat", path: "/cfo-chat", icon: <ChatIcon /> },
  { label: "Flujo de Caja", path: "/flujo-caja", icon: <AccountBalanceWalletIcon /> },
  { label: "Cobranza", path: "/cobranza", icon: <ReceiptLongIcon /> },
  { label: "Configuración", path: "/configuracion", icon: <SettingsIcon /> },
];

// ─── Componente Principal ─────────────────────────────────────────────────────
export default function DashboardLayout() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleDrawerToggle = () => setMobileOpen((prev) => !prev);

  const handleNavClick = (path: string) => {
    navigate(path);
    if (isMobile) setMobileOpen(false);
  };

  // ─── Contenido del Drawer ─────────────────────────────────────────────────
  const drawerContent = (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Spacer para que el contenido del drawer no quede bajo el AppBar */}
      <Toolbar />

      {/* Logo / Branding */}
      <Box sx={{ px: 2.5, py: 2, display: "flex", alignItems: "center", gap: 1.5 }}>
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: "8px",
            bgcolor: "primary.main",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "primary.contrastText",
            fontWeight: 700,
            fontSize: "1rem",
          }}
        >
          F
        </Box>
        <Typography variant="h6" sx={{ fontWeight: 700, color: "primary.main" }}>
          Fluxo
        </Typography>
      </Box>

      {/* Navegación */}
      <List sx={{ px: 1.5, flex: 1 }}>
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <ListItemButton
              key={item.path}
              onClick={() => handleNavClick(item.path)}
              selected={isActive}
              sx={{
                mb: 0.5,
                color: isActive ? "primary.main" : "text.secondary",
                bgcolor: isActive ? "rgba(27,42,74,0.08)" : "transparent",
                "&:hover": { bgcolor: "rgba(27,42,74,0.05)" },
                "&.Mui-selected": {
                  bgcolor: "rgba(27,42,74,0.08)",
                  "&:hover": { bgcolor: "rgba(27,42,74,0.12)" },
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40, color: "inherit" }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                slotProps={{
                  primary: { sx: { fontWeight: isActive ? 600 : 400 } },
                }}
              />
            </ListItemButton>
          );
        })}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: "flex" }}>
      {/* ─── AppBar (Topbar) ───────────────────────────────────────────────── */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          bgcolor: "background.paper",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Toolbar>
          {/* Hamburguesa solo en móvil */}
          <IconButton
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: "none" }, color: "text.primary" }}
            aria-label="Abrir menú de navegación"
          >
            <MenuIcon />
          </IconButton>

          {/* Título contextual */}
          <Typography variant="h6" noWrap sx={{ color: "text.primary", fontWeight: 600, flexGrow: 1 }}>
            {NAV_ITEMS.find((i) => i.path === location.pathname)?.label ?? "Fluxo"}
          </Typography>

          {/* Avatar placeholder */}
          <Tooltip title="Mi cuenta">
            <IconButton sx={{ p: 0 }} aria-label="Cuenta de usuario">
              <Avatar sx={{ bgcolor: "primary.main", width: 36, height: 36, fontSize: "0.875rem" }}>
                U
              </Avatar>
            </IconButton>
          </Tooltip>
        </Toolbar>
      </AppBar>

      {/* ─── Sidebar (Mobile: temporary) ───────────────────────────────────── */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", sm: "none" },
          "& .MuiDrawer-paper": { boxSizing: "border-box", width: drawerWidth },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* ─── Sidebar (Desktop: permanent) ──────────────────────────────────── */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", sm: "block" },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: drawerWidth,
            borderRight: "1px solid",
            borderColor: "divider",
          },
        }}
        open
      >
        {drawerContent}
      </Drawer>

      {/* ─── Área de Contenido Principal ───────────────────────────────────── */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          minHeight: "100vh",
          bgcolor: "background.default",
        }}
      >
        {/* Toolbar vacío para compensar la altura del AppBar fijo */}
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
}
