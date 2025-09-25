import { AUTH_MODES } from "../constant/auth";

export type AuthMode = (typeof AUTH_MODES)[keyof typeof AUTH_MODES];

export interface User {
  id: number;
  name: string;
  email: string;
  created_at: string;
  updated_at: string;
}

export interface RegisterData {
  email: string;
  name: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface LoginResponse {
  user: User;
  token: string;
}

export interface RegisterRequest extends RegisterData {}

export interface RegisterResponse {
  user: User;
  token: string;
}
