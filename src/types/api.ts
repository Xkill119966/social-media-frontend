import { AxiosError } from "axios";

export interface ApiResponse<T = any> {
  data: T;
  message?: string;
  success: boolean;
}

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
  status?: number;
}

// Helper function to handle API errors
export const handleApiError = (error: AxiosError): ApiError => {
  if (error.response?.data) {
    return error.response.data as ApiError;
  }

  return {
    message: error.message || "An unexpected error occurred",
    status: error.response?.status,
  };
};
