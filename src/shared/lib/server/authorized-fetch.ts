import "server-only";

import { getToken as getJwt } from "next-auth/jwt";
import { cookies, headers } from "next/headers";

import type { ActionErrorCode, ApiSuccess, FetchResult } from "../types/action";

async function getAccessToken(): Promise<string | undefined> {
  const jwt = await getJwt({
    req: { headers: await headers(), cookies: await cookies() } as never,
    secret: process.env.NEXTAUTH_SECRET,
  });

  return jwt?.accessToken;
}

function buildAuthorizedUrl(baseUrl: string, path: string): string | null {
  try {
    const url = new URL(baseUrl);
    const basePath = url.pathname.replace(/\/+$/, "");
    const [rawPathname, search = ""] = path.split("?");
    const normalizedPath = rawPathname.startsWith("/") ? rawPathname : `/${rawPathname}`;
    const endpointPath =
      basePath.endsWith("/api") && (normalizedPath === "/api" || normalizedPath.startsWith("/api/"))
        ? normalizedPath.slice("/api".length)
        : normalizedPath;

    url.pathname = `${basePath}${endpointPath}` || "/";
    if (search) url.search = search;
    return url.toString();
  } catch {
    return null;
  }
}

function toErrorCode(status: number): ActionErrorCode {
  if (status === 401) return "unauthenticated";
  if (status === 403) return "forbidden";
  if (status === 400 || status === 422) return "badRequest";
  return "unknown";
}

async function readPayload(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) return undefined;

  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

export async function authorizedFetch<T>(
  path: string,
  init: RequestInit = {}
): Promise<FetchResult<T>> {
  const baseUrl = process.env.API_URL;
  if (!baseUrl) return { ok: false, code: "notConfigured" };

  const targetUrl = buildAuthorizedUrl(baseUrl, path);
  if (!targetUrl) return { ok: false, code: "notConfigured" };

  const token = await getAccessToken();
  if (!token) return { ok: false, code: "unauthenticated" };

  const isFormData = typeof FormData !== "undefined" && init.body instanceof FormData;
  let response: Response;
  try {
    response = await fetch(targetUrl, {
      ...init,
      headers: {
        ...(!isFormData && { "Content-Type": "application/json" }),
        ...init.headers,
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });
  } catch {
    return { ok: false, code: "network" };
  }

  if (!response.ok) return { ok: false, code: toErrorCode(response.status) };

  const body = (await readPayload(response)) as ApiSuccess<T> | undefined;
  return { ok: true, data: body?.payload as T };
}
