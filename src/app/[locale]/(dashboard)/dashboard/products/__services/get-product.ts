import "server-only";

import type { ProductDetails } from "@/types/product";
import { authorizedRequest } from "./authorized-request";

// Always fresh (no cache), so the edit form never shows old values.
export function getProductById(id: string) {
  return authorizedRequest<{ product: ProductDetails }>(`/api/products/${encodeURIComponent(id)}`);
}
