import type { NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

export async function proxy(request: NextRequest) {
  const pathSegments = request.nextUrl.pathname.split("/");
  const locale = routing.locales.find((supportedLocale) => supportedLocale === pathSegments[1]);

  if (!locale || pathSegments[2] !== "dashboard") {
    return intlMiddleware(request);
  }

  const token = await getToken({ req: request });

  if (!token) {
    const loginUrl = new URL(`/${locale}/login`, request.url);
    loginUrl.searchParams.set(
      "callbackUrl",
      `${request.nextUrl.pathname}${request.nextUrl.search}`
    );

    return NextResponse.redirect(loginUrl);
  }

  if (token.role !== "ADMIN") {
    return NextResponse.redirect(new URL(`/${locale}/unauthorized`, request.url));
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: [
    "/en/dashboard/:path*",
    "/ar/dashboard/:path*",
    "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
  ],
};
