import axios, { AxiosError } from "axios";
import { ENV } from "@/config/env";

export interface ApiErrorPayload {
  message?: string;
  error?: string;
  meta?: {
    status_code?: number;
    status_message?: string;
  };
  errors?: Record<string, string[] | string>;
}

const axiosInstance = axios.create({
  baseURL: ENV.API_BASE_URL,
  timeout: ENV.API_TIMEOUT,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export function extractApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError<ApiErrorPayload>(error)) {
    const data = error.response?.data;
    if (data?.message) return data.message;
    if (data?.meta?.status_message) return data.meta.status_message;
    if (data?.error) return data.error;
    if (data?.errors) {
      const firstKey = Object.keys(data.errors)[0];
      const firstVal = firstKey ? data.errors[firstKey] : undefined;
      if (Array.isArray(firstVal) && firstVal[0]) return firstVal[0];
      if (typeof firstVal === "string") return firstVal;
    }
    if (error.code === "ECONNABORTED") {
      return "Request timed out. Please try again.";
    }
    if (!error.response) {
      return "Network error. Please check your connection.";
    }
    return error.message || "Something went wrong. Please try again.";
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "An unexpected error occurred.";
}

// Optional: attach auth token if the project uses bearer authentication
// axiosInstance.interceptors.request.use((config) => {
//   if (typeof window !== "undefined") {
//     const token = localStorage.getItem("auth_token");
//     if (token) config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorPayload>) => {
    if (ENV.IS_DEV) {
      console.error(
        `[API Error] ${error.config?.method?.toUpperCase()} ${error.config?.url}:`,
        error.response?.status,
        extractApiErrorMessage(error)
      );
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
