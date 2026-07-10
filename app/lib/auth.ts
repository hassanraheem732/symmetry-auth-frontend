import { apiClient } from "./api-client";

export interface User {
  id: number;
  email: string;
  role: "ADMIN" | "MANAGER" | "VIEWER";
  provider: string;
  providerId?: string | null;
}

interface LoginResponse {
  user: User;
  accessToken: string;
}

interface RegisterResponse {
  user: User;
  accessToken: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
  confirmPassword: string;
}

export const auth = {
  async login(credentials: LoginCredentials): Promise<User> {
    const response = await apiClient.post<LoginResponse>(
      "/auth/login",
      credentials
    );
    apiClient.setAccessToken(response.accessToken);
    return response.user;
  },

  async register(credentials: RegisterCredentials): Promise<User>{
    const response = await apiClient.post<RegisterResponse>(
        "/auth/register",
        credentials
    );
    apiClient.setAccessToken(response.accessToken);
    return response.user;
  },

  async logout():Promise<void> {
    try{
      await apiClient.post("/auth/logout");
    }finally {
      apiClient.clearTokens();
    }
  },

  async getCurrentUser(): Promise<User> {
  const response = await apiClient.get<{ user: User }>("/auth/me");
  return response.user;
  },

  isAuthenticated(): boolean {
  return !!apiClient.getAccessToken();
  },

  getRoleBadgeColor(role: User["role"]): string{
    switch (role ){
      case "ADMIN":
        return "badge-admin";
      case "MANAGER":
        return "badge-manager";
      default:
        return "badge-viewer";
    }
  },
};