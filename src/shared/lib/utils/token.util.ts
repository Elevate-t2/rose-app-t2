const TOKEN_KEY = "auth_token";

/**
 * Get a cookie value by name
 */
function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;

  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);

  if (parts.length === 2) {
    const cookieValue = parts.pop()?.split(";").shift();
    return cookieValue || null;
  }

  return null;
}

/**
 * Set a cookie with optional expiration
 */
function setCookie(name: string, value: string, days?: number): void {
  if (typeof document === "undefined") return;

  let expires = "";
  if (days) {
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    expires = `; expires=${date.toUTCString()}`;
  }

  // HttpOnly can't be set from JavaScript, but we set Secure and SameSite
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  document.cookie = `${name}=${value}${expires}; path=/${secure}; SameSite=Strict`;
}

/**
 * Delete a cookie
 */
function deleteCookie(name: string): void {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
}

/**
 * Get auth token from custom cookie
 */
export function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;

  return getCookie(TOKEN_KEY);
}

/**
 * Set auth token in cookies (expires in 7 days)
 */
export function setAuthToken(token: string, days: number = 7): void {
  if (typeof window === "undefined") return;
  setCookie(TOKEN_KEY, token, days);
}

/**
 * Remove auth token from cookies
 */
export function removeAuthToken(): void {
  if (typeof window === "undefined") return;
  deleteCookie(TOKEN_KEY);
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated(): boolean {
  return !!getAuthToken();
}
