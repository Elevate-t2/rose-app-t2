import type { NextRequest } from "next/server";
import type { JWT } from "next-auth/jwt";
import createMiddleware from "next-intl/middleware";
import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

import { DASHBOARD_ROLES } from "@/shared/lib/constants/auth.constants";
import { isAccessTokenExpired } from "@/shared/lib/utils/access-token.util";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

function isSignedIn(token: JWT | null): token is JWT {
  if (!token?.accessToken) return false;

  return !isAccessTokenExpired(token.accessToken);
}

function canOpenDashboard(role: string | undefined): boolean {
  return DASHBOARD_ROLES.some((dashboardRole) => dashboardRole === role);
}

function redirectToLogin(request: NextRequest, locale: string) {
  const loginUrl = new URL(`/${locale}/login`, request.url);
  loginUrl.searchParams.set("callbackUrl", `${request.nextUrl.pathname}${request.nextUrl.search}`);

  return NextResponse.redirect(loginUrl);
}

export async function proxy(request: NextRequest) {
  const pathSegments = request.nextUrl.pathname.split("/");
  const locale = routing.locales.find((supportedLocale) => supportedLocale === pathSegments[1]);

  if (!locale || pathSegments[2] !== "dashboard") {
    return intlMiddleware(request);
  }

  const token = await getToken({ req: request });

  if (!isSignedIn(token)) {
    return redirectToLogin(request, locale);
  }

  if (!canOpenDashboard(token.role)) {
    return NextResponse.redirect(new URL(`/${locale}/unauthorized`, request.url));
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!api|trpc|_next|_vercel|.*\\..*).*)"],
};
