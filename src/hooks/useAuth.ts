import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authService } from "../services/authService";
import type { LoginRequest, RegisterRequest } from "../types/auth";
import { useAuthStore } from "../stores/authStore";

// Query keys
export const authKeys = {
  all: ["auth"] as const,
  currentUser: () => [...authKeys.all, "currentUser"] as const,
};

// Login mutation
export const useLoginMutation = () => {
  const { setAuth } = useAuthStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (credentials: LoginRequest) => authService.login(credentials),
    onSuccess: (data) => {
      // Update auth store with user and token
      setAuth(data.user, data.token);

      // Invalidate and refetch user-related queries
      queryClient.invalidateQueries({ queryKey: authKeys.all });

      console.log("✅ Login successful:", data.user.name);
    },
    onError: (error: any) => {
      console.error("❌ Login failed:", error.message);
    },
  });
};

// Register mutation
export const useRegisterMutation = () => {
  const { setAuth } = useAuthStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userData: RegisterRequest) => authService.register(userData),
    onSuccess: (data) => {
      // Update auth store with user and token
      setAuth(data.user, data.token);

      // Invalidate and refetch user-related queries
      queryClient.invalidateQueries({ queryKey: authKeys.all });

      console.log("✅ Registration successful:", data.user.name);
    },
    onError: (error: any) => {
      console.error("❌ Registration failed:", error.message);
    },
  });
};

// Logout mutation
export const useLogoutMutation = () => {
  const { logout } = useAuthStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      // Clear auth store
      logout();

      // Clear all cached data
      queryClient.clear();

      console.log("✅ Logout successful");
    },
    onError: (error: any) => {
      console.error("❌ Logout failed:", error.message);
      // Still logout locally even if API call fails
      logout();
      queryClient.clear();
    },
  });
};

// Get current user query
export const useCurrentUserQuery = () => {
  const { isAuthenticated } = useAuthStore();

  return useQuery({
    queryKey: authKeys.currentUser(),
    queryFn: () => authService.getCurrentUser(),
    enabled: isAuthenticated, // Only run if user is authenticated
    staleTime: 1000 * 60 * 5, // 5 minutes
    gcTime: 1000 * 60 * 10, // 10 minutes
    retry: (failureCount, error: any) => {
      // Don't retry on 401 errors
      if (error?.status === 401) return false;
      return failureCount < 3;
    },
  });
};
