import type { AxiosError } from "axios";

interface ApiErrorBody {
  error?: string;
  message?: string;
}

/**
 * Safely extracts a human-readable error message from an unknown catch value,
 * without resorting to `any`. Falls back to the provided default message.
 */
export function getErrorMessage(err: unknown, fallback: string): string {
  const axiosErr = err as AxiosError<ApiErrorBody>;
  return axiosErr?.response?.data?.message ?? axiosErr?.response?.data?.error ?? fallback;
}