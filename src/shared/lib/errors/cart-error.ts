import type { CartErrorCode } from "@/shared/lib/types/cart";

type CartMessageKey = "sessionExpired" | "addError";

export class CartError extends Error {
  readonly code: CartErrorCode;

  constructor(code: CartErrorCode) {
    super(code);
    this.name = "CartError";
    this.code = code;
  }
}

// Always a translated message; raw backend text is never shown
export function getCartErrorMessage(error: CartError, t: (key: CartMessageKey) => string): string {
  return error.code === "unauthenticated" ? t("sessionExpired") : t("addError");
}
