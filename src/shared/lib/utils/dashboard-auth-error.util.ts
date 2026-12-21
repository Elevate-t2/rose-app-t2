import type { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";

type AppRouter = ReturnType<typeof useRouter>;

// Our actions put their error code in the error message: `new Error(code)` or `ActionError`.
const UNAUTHENTICATED_CODE = "unauthenticated";
const FORBIDDEN_CODE = "forbidden";
const DASHBOARD_SEGMENT = "dashboard";
const MAX_QUERY_RETRIES = 3;

function getDashboardLocale(): string | null {
  const [, locale, section] = window.location.pathname.split("/");

  return section === DASHBOARD_SEGMENT ? locale : null;
}

function isAuthError(error: Error): boolean {
  return error.message === UNAUTHENTICATED_CODE || error.message === FORBIDDEN_CODE;
}

function redirectToLogin(locale: string) {
  const { pathname, search } = window.location;
  const callbackUrl = encodeURIComponent(`${pathname}${search}`);

  void signOut({ callbackUrl: `/${locale}/login?callbackUrl=${callbackUrl}` });
}

// Trying again cannot fix 401 or 403, so those fail at once.
export function shouldRetryQuery(failureCount: number, error: Error): boolean {
  return !isAuthError(error) && failureCount < MAX_QUERY_RETRIES;
}

// The one place for 401 and 403 from dashboard requests. Store pages keep their own handling.
export function handleDashboardAuthError(error: Error, router: AppRouter) {
  const locale = getDashboardLocale();
  if (!locale) return;

  if (error.message === UNAUTHENTICATED_CODE) {
    redirectToLogin(locale);
    return;
  }

  if (error.message === FORBIDDEN_CODE) {
    router.replace(`/${locale}/unauthorized`);
  }
}
