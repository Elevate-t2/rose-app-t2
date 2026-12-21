import type { LoginRequest, LoginResponse } from "../types/login";
import { AUTH_ENDPOINTS, getAuthApiUrl } from "./auth.endpoint";

export type LoginErrorCode =
  | "INVALID_CREDENTIALS"
  | "NETWORK_ERROR"
  | "SERVER_ERROR"
  | "CONFIG_ERROR";

export class LoginApiError extends Error {
  constructor(
    public readonly code: LoginErrorCode,
    message: string,
    options?: ErrorOptions,
  ) {
    super(message, options);
    this.name = "LoginApiError";
  }
}

export async function loginApi(credentials: LoginRequest): Promise<LoginResponse> {
  let url: string;

  try {
    url = getAuthApiUrl(AUTH_ENDPOINTS.LOGIN);
  } catch (error) {
    throw new LoginApiError(
      "CONFIG_ERROR",
      error instanceof Error ? error.message : "API_URL is not configured",
      { cause: error },
    );
  }

  let response: Response;

  try {
    response = await fetch(url, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
      cache: "no-store",
    });
  } catch (error) {
    throw new LoginApiError("NETWORK_ERROR", "Unable to reach authentication server", {
      cause: error,
    });
  }

  const rawBody = await response.text();
  let data: (Partial<LoginResponse> & { message?: string }) | null = null;

  if (rawBody) {
    try {
      data = JSON.parse(rawBody) as Partial<LoginResponse> & { message?: string };
    } catch {
      data = null;
    }
  }

  if (
    response.status === 400 ||
    response.status === 401 ||
    response.status === 403 ||
    response.status === 422 ||
    (response.ok && data?.status === false)
  ) {
    throw new LoginApiError(
      "INVALID_CREDENTIALS",
      data?.message || "Invalid username or password",
    );
  }

  if (!response.ok || !data?.status || !data.payload?.user || !data.payload?.token) {
    throw new LoginApiError(
      "SERVER_ERROR",
      data?.message || `Authentication request failed (${response.status})`,
    );
  }

  return data as LoginResponse;
}
