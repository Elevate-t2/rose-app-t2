
import { getToken as getJwt } from "next-auth/jwt";
import { cookies, headers } from "next/headers";

import type { ActionErrorCode, ApiSuccess, FetchResult } from "../types/account";

async function getToken(): Promise<string | undefined> {
  const jwt = await getJwt({
    req: { headers: await headers(), cookies: await cookies() } as never,
    secret: process.env.NEXTAUTH_SECRET,
  });

  return jwt?.accessToken;
}

async function readJson(response: Response): Promise<unknown> {
  const text = await response.text();

  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

function toErrorCode(status: number): ActionErrorCode {
  if (status === 401) return "unauthenticated";
  if (status === 400 || status === 422) return "badRequest";
  return "unknown";
}

function formatApiErrorMessage(body: unknown): string | undefined {
  if (!body || typeof body !== "object") return undefined;

  const record = body as {
    message?: unknown;
    error?: unknown;
    errors?: unknown;
  };

  const baseMessage =
    typeof record.message === "string" && record.message.trim()
      ? record.message.trim()
      : typeof record.error === "string" && record.error.trim()
        ? record.error.trim()
        : undefined;

  const details: string[] = [];

  if (Array.isArray(record.errors)) {
    for (const entry of record.errors) {
      if (!entry || typeof entry !== "object") {
        if (typeof entry === "string" && entry.trim()) details.push(entry.trim());
        continue;
      }
      const e = entry as {
        path?: unknown;
        param?: unknown;
        field?: unknown;
        msg?: unknown;
        message?: unknown;
        messages?: unknown;
      };
      const path =
        typeof e.path === "string"
          ? e.path
          : typeof e.param === "string"
            ? e.param
            : typeof e.field === "string"
              ? e.field
              : undefined;
      const msg =
        typeof e.msg === "string"
          ? e.msg
          : typeof e.message === "string"
            ? e.message
            : Array.isArray(e.messages)
              ? e.messages.filter((m): m is string => typeof m === "string").join(", ")
              : undefined;

      if (path && msg) details.push(`${path}: ${msg}`);
      else if (msg) details.push(msg);
      else if (path) details.push(path);
    }
  } else if (record.errors && typeof record.errors === "object") {
    for (const [field, value] of Object.entries(record.errors as Record<string, unknown>)) {
      if (typeof value === "string" && value.trim()) {
        details.push(`${field}: ${value.trim()}`);
      } else if (Array.isArray(value)) {
        const msgs = value.filter((m): m is string => typeof m === "string" && m.trim().length > 0);
        if (msgs.length > 0) details.push(`${field}: ${msgs.join(", ")}`);
      }
    }
  }

  if (details.length === 0) return baseMessage;
  const detailText = details.join("; ");
  return baseMessage ? `${baseMessage} (${detailText})` : detailText;
}

function buildAuthorizedUrl(baseUrl: string, path: string): string | null {
  try {
    const url = new URL(baseUrl);
    const basePath = url.pathname.replace(/\/+$/, "");
    const [rawPathname, search = ""] = path.split("?");

    const normalizedPath = rawPathname.startsWith("/")
      ? rawPathname
      : `/${rawPathname}`;

    const endpointPath =
      basePath.endsWith("/api") &&
      (normalizedPath === "/api" || normalizedPath.startsWith("/api/"))
        ? normalizedPath.slice("/api".length)
        : normalizedPath;

    url.pathname = `${basePath}${endpointPath}` || "/";

    if (search) {
      url.search = search;
    }

    return url.toString();
  } catch {
    return null;
  }
}

export async function authorizedFetch<T>(
  path: string,
  init: RequestInit = {}
): Promise<FetchResult<T>> {
  const baseUrl = process.env.API_URL;

  if (!baseUrl) {
    return { ok: false, code: "notConfigured" };
  }

  const targetUrl = buildAuthorizedUrl(baseUrl, path);

  if (!targetUrl) {
    return { ok: false, code: "notConfigured" };
  }

  const token = await getToken();

  if (!token) {
    return { ok: false, code: "unauthenticated" };
  }

  const requestHeaders = new Headers(init.headers);
  const isFormData = init.body instanceof FormData;

  if (isFormData) {
    // Let fetch generate the multipart boundary automatically.
    requestHeaders.delete("Content-Type");
  } else if (!requestHeaders.has("Content-Type")) {
    requestHeaders.set("Content-Type", "application/json");
  }

  requestHeaders.set("Authorization", `Bearer ${token}`);

  let response: Response;

  try {
    response = await fetch(targetUrl, {
      ...init,
      headers: requestHeaders,
      cache: "no-store",
    });
  } catch {
    return { ok: false, code: "network" };
  }

  if (!response.ok) {
    const errorBody = await readJson(response);
    const message = formatApiErrorMessage(errorBody);

    if (process.env.NODE_ENV !== "production") {
      const requestPath = (() => {
        try {
          const url = new URL(targetUrl);
          return `${url.pathname}${url.search}`;
        } catch {
          return path;
        }
      })();

      console.error("[authorizedFetch] API request failed", {
        path: requestPath,
        method: init.method ?? "GET",
        status: response.status,
        message,
        details:
          errorBody && typeof errorBody === "object" && "errors" in (errorBody as Record<string, unknown>)
            ? (errorBody as { errors?: unknown }).errors
            : undefined,
      });
    }

    return {
      ok: false,
      code: toErrorCode(response.status),
      status: response.status,
      message,
    };
  }

  const body = (await readJson(response)) as ApiSuccess<T> | undefined;

  return {
    ok: true,
    data: body?.payload as T,
  };
}
