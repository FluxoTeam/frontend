import { useState, type FormEvent } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import {
  Box,
  Button,
  Divider,
  TextField,
  Typography,
  Alert,
  CircularProgress,
  Link,
  Paper,
  Stack,
} from "@mui/material";
import GoogleIcon from "@mui/icons-material/Google";

import { loginWithGoogle, loginWithEmail } from "../../services/authService";

export default function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGoogleLogin = async () => {
    setError(null);
    setGoogleLoading(true);
    try {
      const response = await loginWithGoogle();
      console.log("Google login exitoso:", response.user.name);
      navigate("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al iniciar con Google.");
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleEmailLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const response = await loginWithEmail({ email, password });
      console.log("Login exitoso:", response.user.name);
      navigate("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al iniciar sesión.");
    } finally {
      setLoading(false);
    }
  };

  const isLoading = loading || googleLoading;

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
          maxWidth: 420,
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
        }}
      >
        <Typography variant="h4" sx={{ textAlign: "center", mb: 0.5 }}>
          Iniciar Sesión
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center", mb: 3 }}>
          Ingresa a tu cuenta de Fluxo
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {/* ─── Botón de Google (prominente) ─────────────────────────────── */}
        <Button
          variant="outlined"
          fullWidth
          size="large"
          startIcon={googleLoading ? <CircularProgress size={20} /> : <GoogleIcon />}
          onClick={handleGoogleLogin}
          disabled={isLoading}
          sx={{
            mb: 3,
            py: 1.5,
            borderColor: "divider",
            color: "text.primary",
            fontWeight: 600,
            fontSize: "1rem",
            "&:hover": { bgcolor: "rgba(27,42,74,0.04)", borderColor: "primary.main" },
          }}
        >
          Continuar con Google
        </Button>

        <Divider sx={{ mb: 3 }}>
          <Typography variant="caption" color="text.secondary">
            o con correo electrónico
          </Typography>
        </Divider>

        {/* ─── Formulario de email ─────────────────────────────────────── */}
        <Box component="form" onSubmit={handleEmailLogin} noValidate>
          <Stack spacing={2}>
            <TextField
              label="Correo electrónico"
              type="email"
              fullWidth
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
              autoComplete="email"
            />
            <TextField
              label="Contraseña"
              type="password"
              fullWidth
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
              autoComplete="current-password"
            />
          </Stack>

          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            disabled={isLoading}
            sx={{ mt: 3, mb: 2 }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : "Entrar"}
          </Button>
        </Box>

        <Typography variant="body2" sx={{ textAlign: "center" }}>
          ¿No tienes cuenta?{" "}
          <Link component={RouterLink} to="/auth/register" underline="hover">
            Regístrate
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
}
