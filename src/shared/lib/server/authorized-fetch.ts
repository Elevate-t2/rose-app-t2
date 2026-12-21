import { getToken as getJwt } from "next-auth/jwt";
import { cookies, headers } from "next/headers";

import type { ActionErrorCode, ApiSuccess, FetchResult } from "@/shared/lib/types/api";

// The API token lives inside the NextAuth JWT cookie (see src/auth.ts).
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
    // Empty or non-JSON body: there is no payload to read.
    return undefined;
  }
}

function toErrorCode(status: number): ActionErrorCode {
  if (status === 401) return "unauthenticated";
  if (status === 403) return "forbidden";
  if (status === 400 || status === 422) return "badRequest";
  return "unknown";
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
  if (!baseUrl) return { ok: false, code: "notConfigured" };

  const targetUrl = buildAuthorizedUrl(baseUrl, path);
  if (!targetUrl) return { ok: false, code: "notConfigured" };

  const token = await getToken();
  if (!token) return { ok: false, code: "unauthenticated" };

  let response: Response;
  try {
    response = await fetch(targetUrl, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...init.headers,
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });
  } catch {
    return { ok: false, code: "network" };
  }

  if (!response.ok) return { ok: false, code: toErrorCode(response.status) };

  const body = (await readJson(response)) as ApiSuccess<T> | undefined;
  return { ok: true, data: body?.payload as T };
}
