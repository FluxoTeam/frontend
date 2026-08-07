import type {
  LoginRequest,
  RegisterRequest,
  AuthResponse,
} from "../types/auth";

// ─── Configuración base (cambiar cuando exista el backend real) ───────────────
// const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:3000/api";

/** Utilidad para simular latencia de red */
function delay<T>(data: T, ms = 1000): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms));
}

// ─── Servicio de Autenticación ────────────────────────────────────────────────

/**
 * Inicia sesión con Google OAuth.
 * TODO: Reemplazar por el flujo real de Google Sign-In + fetch(`${API_BASE}/auth/google`)
 */
export async function loginWithGoogle(): Promise<AuthResponse> {
  return delay<AuthResponse>({
    token: "mock-google-jwt-token-abc",
    user: {
      id: "usr_google_001",
      name: "Usuario Google",
      email: "usuario@gmail.com",
      avatarUrl: "https://ui-avatars.com/api/?name=UG&background=1B2A4A&color=fff",
    },
  });
}

/**
 * Inicia sesión con correo y contraseña.
 * TODO: Reemplazar por fetch(`${API_BASE}/auth/login`, { ... })
 */
export async function loginWithEmail(credentials: LoginRequest): Promise<AuthResponse> {
  if (!credentials.email || !credentials.password) {
    throw new Error("Correo y contraseña son obligatorios.");
  }

  return delay<AuthResponse>({
    token: "mock-jwt-token-xyz-123",
    user: {
      id: "usr_001",
      name: "Usuario Demo",
      email: credentials.email,
    },
  });
}

/**
 * Registra un nuevo usuario con correo.
 * TODO: Reemplazar por fetch(`${API_BASE}/auth/register`, { ... })
 */
export async function register(data: RegisterRequest): Promise<AuthResponse> {
  if (!data.email || !data.password || !data.name) {
    throw new Error("Todos los campos son obligatorios.");
  }

  return delay<AuthResponse>({
    token: "mock-jwt-token-new-user-456",
    user: {
      id: "usr_002",
      name: data.name,
      email: data.email,
    },
  });
}

/**
 * Cierra la sesión del usuario.
 * TODO: Reemplazar por fetch(`${API_BASE}/auth/logout`, { method: "POST" })
 */
export async function logout(): Promise<{ success: boolean }> {
  return delay({ success: true }, 500);
}
