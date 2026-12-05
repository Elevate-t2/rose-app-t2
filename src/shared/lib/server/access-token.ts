import "server-only";

import type { NextRequest } from "next/server";
import { cookies, headers } from "next/headers";
import { getToken } from "next-auth/jwt";

// The API token lives inside the NextAuth JWT cookie (see src/auth.ts).
export async function getAccessToken(): Promise<string | undefined> {
  // getToken only reads `headers` and `cookies`; the App Router has no request object here,
  // so we pass those two and type them as the NextRequest shape getToken accepts.
  const req = { headers: await headers(), cookies: await cookies() } as unknown as NextRequest;

  const jwt = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

  return jwt?.accessToken;
}
