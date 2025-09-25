import axios from "axios";
import type {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import { useAuthStore } from "../stores/authStore";

// Create axios instance
export const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api` || "http://localhost:3000/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Get token from auth store
    const token = useAuthStore.getState().getToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Log request for debugging
    console.log(
      `🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`,
      {
        data: config.data,
        params: config.params,
      }
    );

    return config;
  },
  (error: AxiosError) => {
    console.error("❌ Request Error:", error);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response: AxiosResponse) => {
    // Log successful response
    console.log(
      `✅ API Response: ${response.config.method?.toUpperCase()} ${
        response.config.url
      }`,
      {
        status: response.status,
        data: response.data,
      }
    );

    return response;
  },
  (error: AxiosError) => {
    console.error("❌ Response Error:", error);

    // Handle different error status codes
    if (error.response) {
      const { status, data } = error.response;

      switch (status) {
        case 401:
          // Unauthorized - clear auth and redirect to login
          console.warn("🔒 Unauthorized access - logging out");
          useAuthStore.getState().logout();
          window.location.href = "/auth";
          break;

        case 403:
          // Forbidden
          console.warn("🚫 Forbidden access");
          break;

        case 404:
          // Not found
          console.warn("🔍 Resource not found");
          break;

        case 422:
          // Validation error
          console.warn("📝 Validation error:", data);
          break;

        case 500:
          // Server error
          console.error("🔥 Server error");
          break;

        default:
          console.error(`💥 HTTP Error ${status}:`, data);
      }
    } else if (error.request) {
      // Network error
      console.error("🌐 Network error - no response received");
    } else {
      // Request setup error
      console.error("⚙️ Request setup error:", error.message);
    }

    return Promise.reject(error);
  }
);

export default api;
