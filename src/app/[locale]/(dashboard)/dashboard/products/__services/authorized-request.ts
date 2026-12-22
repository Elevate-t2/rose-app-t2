import "server-only";

import { getToken as getJwt } from "next-auth/jwt";
import { cookies, headers } from "next/headers";

import type { ActionErrorCode, ApiSuccess } from "@/app/[locale]/account/lib/types/account";

export type RequestErrorCode = ActionErrorCode | "notFound" | "forbidden";

export type RequestResult<T> =
  | { ok: true; data: T }
  | { ok: false; code: RequestErrorCode; message?: string };

// The API token lives inside the NextAuth JWT cookie.
async function getToken(): Promise<string | undefined> {
  const jwt = await getJwt({
    req: { headers: await headers(), cookies: await cookies() } as never,
    secret: process.env.NEXTAUTH_SECRET,
  });

  return jwt?.accessToken;
}

function getErrorCode(status: number): RequestErrorCode {
  if (status === 401) return "unauthenticated";
  if (status === 403) return "forbidden";
  if (status === 404) return "notFound";
  if (status === 400 || status === 422) return "badRequest";
  return "unknown";
}

// The API answers errors as { status: false, code, message } and may add the failing fields.
async function readErrorMessage(response: Response, path: string): Promise<string | undefined> {
  try {
    const body = (await response.json()) as {
      message?: string;
      errors?: unknown;
      payload?: unknown;
    };

    // Server terminal only: the error body has no token, and it shows which field failed.
    console.error("[authorizedRequest] API error", response.status, path, JSON.stringify(body));

    const details = body.errors ?? body.payload;
    return details ? `${body.message ?? ""} ${JSON.stringify(details)}`.trim() : body.message;
  } catch {
    return undefined;
  }
}

// Sends a request with the logged-in user's token.
// `path` starts with /api (for example "/api/products"). A FormData body is sent as multipart.
export async function authorizedRequest<T>(
  path: string,
  init: RequestInit = {}
): Promise<RequestResult<T>> {
  const apiUrl = process.env.API_URL;
  if (!apiUrl) return { ok: false, code: "notConfigured" };

  // API_URL may or may not end with /api: keep only the host part.
  const baseUrl = apiUrl.replace(/\/+$/, "").replace(/\/api$/i, "");

  const token = await getToken();
  if (!token) return { ok: false, code: "unauthenticated" };

  const isFormData = init.body instanceof FormData;

  let response: Response;
  try {
    response = await fetch(`${baseUrl}${path}`, {
      ...init,
      headers: {
        // For files, fetch must set the Content-Type itself (it adds the multipart boundary).
        ...(isFormData ? {} : { "Content-Type": "application/json" }),
        ...init.headers,
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });
  } catch (error) {
    // Server terminal only (no token here): shows why the request failed, for example ENOTFOUND or a timeout.
    const cause = error instanceof Error ? (error.cause as { code?: string } | undefined) : undefined;
    console.error("[authorizedRequest] network error", path, error, cause?.code);
    return { ok: false, code: "network" };
  }

  if (!response.ok) {
    return {
      ok: false,
      code: getErrorCode(response.status),
      message: await readErrorMessage(response, path),
    };
  }

  const body = (await response.json()) as ApiSuccess<T>;
  return { ok: true, data: body.payload };
}
