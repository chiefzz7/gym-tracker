import { api } from "./client";
import type { User } from "@/types";

export interface AuthResponse {
  user: User;
  token: string;
}

export const authApi = {
  register: (data: { name: string; email: string; password: string }) =>
    api.post<AuthResponse>("/auth/register", data).then((r) => r.data),

  login: (data: { email: string; password: string }) =>
    api.post<AuthResponse>("/auth/login", data).then((r) => r.data),

  logout: () => api.post("/auth/logout"),

  me: () => api.get<User>("/auth/me").then((r) => r.data),

  forgotPassword: (email: string) =>
    api.post<{ message: string; resetLinkDev?: string }>("/auth/forgot-password", { email }).then((r) => r.data),

  resetPassword: (data: { token: string; password: string }) =>
    api.post<{ message: string }>("/auth/reset-password", data).then((r) => r.data),
};
