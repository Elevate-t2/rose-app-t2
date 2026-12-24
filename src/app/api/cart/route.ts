import { NextResponse } from "next/server";

import { CART_ENDPOINTS } from "@/shared/lib/apis/cart/cart.endpoint";
import { getAccessToken } from "@/shared/lib/server/access-token";
import type { CartItem, CartResponse } from "@/shared/lib/types/cart";

interface BackendCartResponse {
  payload?: { cartItems?: CartItem[] };
}

// Proxies GET /api/cart so the access token never reaches the browser
export async function GET(): Promise<NextResponse> {
  const baseUrl = process.env.API_URL;
  if (!baseUrl) return NextResponse.json({ message: "API_URL is not configured" }, { status: 500 });

  const token = await getAccessToken();
  if (!token) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const response = await fetch(`${baseUrl}${CART_ENDPOINTS.CART}`, {
    headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
    cache: "no-store",
  });

  if (!response.ok) {
    return NextResponse.json({ message: "Failed to fetch cart" }, { status: response.status });
  }

  const body = (await response.json()) as BackendCartResponse;

  // Return only what the UI needs
  const items = (body.payload?.cartItems ?? []).map(({ id, productId, quantity }) => ({
    id,
    productId,
    quantity,
  }));

  return NextResponse.json<CartResponse>({ items });
}
