const MILLISECONDS_PER_SECOND = 1000;

// Reads the "exp" claim of a JWT. A token we cannot read has no known expiry.
function getTokenExpiryTime(accessToken: string): number | null {
  try {
    const [, payloadPart] = accessToken.split(".");
    const payload: unknown = JSON.parse(atob(payloadPart.replace(/-/g, "+").replace(/_/g, "/")));

    if (
      typeof payload === "object" &&
      payload !== null &&
      "exp" in payload &&
      typeof payload.exp === "number"
    ) {
      return payload.exp * MILLISECONDS_PER_SECOND;
    }

    return null;
  } catch {
    return null;
  }
}

export function isAccessTokenExpired(accessToken: string): boolean {
  const expiryTime = getTokenExpiryTime(accessToken);

  return expiryTime !== null && expiryTime <= Date.now();
}
