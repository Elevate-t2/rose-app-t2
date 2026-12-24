import type { CartResponse } from "@/shared/lib/types/cart";

// Reads the cart through the local Route Handler (token stays on the server)
export async function getCart(): Promise<CartResponse> {
  const response = await fetch("/api/cart", { headers: { Accept: "application/json" } });

  if (!response.ok) throw new Error("Failed to fetch cart");

  return response.json();
}
