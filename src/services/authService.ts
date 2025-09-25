import type {
  ApiResponse,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  User,
} from "../types/auth";

import api from "../api";

class AuthService {
  // Login user
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    try {
      // Connect to real backend API
      const response = await api.post<ApiResponse<LoginResponse>>(
        "/login",
        credentials
      );

      // Extract data from API response
      const { user, token } = response.data.data;

      // Store token in localStorage for persistence
      localStorage.setItem("authToken", token);

      return { user, token };
    } catch (error: any) {
      console.error("Login error:", error);
      throw new Error(error.response?.data?.message || "Login failed");
    }
  }

  // Register user
  async register(userData: RegisterRequest): Promise<RegisterResponse> {
    try {
      // Connect to real backend API
      const response = await api.post<ApiResponse<RegisterResponse>>(
        "/register",
        userData
      );

      // Extract data from API response
      const { user, token } = response.data.data;

      // Store token in localStorage for persistence
      localStorage.setItem("authToken", token);

      return { user, token };
    } catch (error: any) {
      console.error("Register error:", error);
      throw new Error(error.response?.data?.message || "Registration failed");
    }
  }

  // Logout user
  async logout(): Promise<void> {
    try {
      // Call backend logout endpoint
      await api.post("/logout");
      // Clear token from localStorage
      localStorage.removeItem("authToken");
    } catch (error: any) {
      // Even if logout fails, clear local token
      localStorage.removeItem("authToken");
      console.error("Logout error:", error);
    }
  }

  // Refresh token
  async refreshToken(): Promise<{ token: string }> {
    try {
      const response = await api.post<ApiResponse<{ token: string }>>(
        "/refresh"
      );
      // Update token in localStorage
      const token = response.data.data.token;
      localStorage.setItem("authToken", token);
      return { token };
    } catch (error: any) {
      // Clear token if refresh fails
      localStorage.removeItem("authToken");
      console.error("Refresh token error:", error);
      throw new Error("Token refresh failed");
    }
  }

  // Get current user profile
  async getCurrentUser(): Promise<User> {
    try {
      const response = await api.get<ApiResponse<User>>("/profile");
      return response.data.data;
    } catch (error: any) {
      console.error("Get current user error:", error);
      throw new Error(error.response?.data?.message || "Failed to get user profile");
    }
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    const token = localStorage.getItem("authToken");
    return !!token;
  }

  // Get token from localStorage
  getToken(): string | null {
    return localStorage.getItem("authToken");
  }
}

export const authService = new AuthService();
