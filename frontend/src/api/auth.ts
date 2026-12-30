import { apiClient } from "./axios";

/**
 * PropIntel AI - Authentication API
 */

export interface AuthUser {
  _id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  profileImage?: string;
  isVerified?: boolean;
}

/* =========================
   Login
========================= */

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  success?: boolean;
  message?: string;
  accessToken?: string;
  token?: string;
  user?: AuthUser;
  data?: {
    accessToken?: string;
    token?: string;
    user?: AuthUser;
  };
}

export async function login(data: LoginRequest) {
  const response = await apiClient.post<LoginResponse>(
    "/auth/login",
    data
  );

  return response;
}

/* =========================
   Register
========================= */

export interface RegisterRequest {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: "buyer" | "seller";
}

export interface RegisterResponse {
  success: boolean;
  message: string;
  data?: {
    user?: AuthUser;
    accessToken?: string;
    token?: string;
  };
  user?: AuthUser;
  accessToken?: string;
  token?: string;
}

export async function register(
  data: RegisterRequest
): Promise<RegisterResponse> {
  const response = await apiClient.post<RegisterResponse>(
    "/auth/register",
    data
  );

  return response.data;
}

/* =========================
   Current User
========================= */

export async function getCurrentUser() {
  const response = await apiClient.get<{
    success?: boolean;
    message?: string;
    data?: AuthUser;
    user?: AuthUser;
  }>("/auth/me");

  return response;
}

/* =========================
   Verify Email
========================= */

export async function verifyEmail(token: string) {
  const response = await apiClient.get(
    `/auth/verify-email/${encodeURIComponent(token)}`
  );

  return response.data;
}

/* =========================
   Resend Verification Email
========================= */

export async function resendVerification(data: {
  email: string;
}) {
  const response = await apiClient.post(
    "/auth/resend-verification",
    data
  );

  return response.data;
}

/* =========================
   Logout
========================= */

export async function logoutApi() {
  try {
    await apiClient.post("/auth/logout");
  } catch {
    // Frontend logout should still work
    // if the backend logout endpoint fails.
  }
}