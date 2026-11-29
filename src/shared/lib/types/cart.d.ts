export type CartErrorCode =
  "notConfigured" | "unauthenticated" | "network" | "badRequest" | "unknown";

export type CartActionResult = { ok: true } | { ok: false; code: CartErrorCode };

// Only the fields the UI needs from GET /api/cart
export interface CartItem {
  id: string;
  productId: string;
  quantity: number;
}

export interface CartResponse {
  items: CartItem[];
}
