// ─── Interfaces del módulo de autenticación ──────────────────────────────────

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: UserProfile;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
}

export interface OnboardingData {
  companyName: string;
  businessType: string;
  employees: number;
  city: string;
  currency: string;
}

export interface OnboardingResponse {
  success: boolean;
  message: string;
}
