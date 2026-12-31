import { AxiosRequestConfig } from "axios";
import { toast } from "react-toastify";
import axiosInstance, { extractApiErrorMessage } from "./axiosInstance";

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface ApiCallOptions {
  /** Query parameters (also used for POST/PUT/PATCH if both body and query params are needed) */
  queryParams?: Record<string, unknown>;
  /** Extra Axios request config (headers, signal, responseType, etc.) */
  config?: Omit<AxiosRequestConfig, "method" | "url" | "data" | "params">;
  /** Show a success toast notification automatically when the request succeeds */
  showSuccessToast?: boolean;
  /** Custom success message (used when `showSuccessToast` is true) */
  successMessage?: string;
  /** Show an error toast notification automatically when the request fails (defaults to true) */
  showErrorToast?: boolean;
  /** Custom fallback error message */
  errorMessage?: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data: T | null;
  error: string | null;
  status: number | null;
}

/**
 * Common API caller powered by Axios + react-toastify.
 *
 * - For `GET` / `DELETE`, `params` is sent as URL query params.
 * - For `POST` / `PUT` / `PATCH`, `params` is sent as the JSON/FormData request body.
 * - Never throws: always resolves to `{ success, data, error, status }`.
 */
export async function apiCall<TResponse = unknown, TParams = unknown>(
  method: HttpMethod,
  endpoint: string,
  params?: TParams,
  options: ApiCallOptions = {}
): Promise<ApiResponse<TResponse>> {
  const {
    queryParams,
    config,
    showSuccessToast = false,
    successMessage,
    showErrorToast = true,
    errorMessage,
  } = options;

  try {
    const upperMethod = method.toUpperCase() as HttpMethod;
    const isQueryOnlyMethod =
      upperMethod === "GET" || upperMethod === "DELETE";

    const response = await axiosInstance.request<TResponse>({
      ...config,
      method: upperMethod,
      url: endpoint,
      params: isQueryOnlyMethod ? (params ?? queryParams) : queryParams,
      data: isQueryOnlyMethod ? undefined : params,
    });

    if (showSuccessToast && typeof window !== "undefined") {
      const resData = response.data as {
        message?: unknown;
        meta?: { status_message?: unknown };
      } | null;
      const apiMsg =
        typeof response.data === "string" && response.data.trim()
          ? response.data
          : typeof resData === "object" && resData !== null
            ? typeof resData.message === "string" && resData.message.trim()
              ? resData.message
              : typeof resData.meta?.status_message === "string" &&
                  resData.meta.status_message.trim()
                ? resData.meta.status_message
                : undefined
            : undefined;

      toast.success(
        successMessage ?? apiMsg ?? "Request completed successfully."
      );
    }

    return {
      success: true,
      data: response.data,
      error: null,
      status: response.status,
    };
  } catch (err) {
    const message = errorMessage ?? extractApiErrorMessage(err);
    const status =
      typeof err === "object" &&
      err !== null &&
      "response" in err &&
      typeof (err as { response?: { status?: number } }).response?.status ===
        "number"
        ? (err as { response: { status: number } }).response.status
        : null;

    if (showErrorToast && typeof window !== "undefined") {
      toast.error(message);
    }

    return {
      success: false,
      data: null,
      error: message,
      status,
    };
  }
}
