export const PRODUCTS_ENDPOINTS = {
  LIST: (query: string) => `/api/products?${query}`,
  DELETE: (productId: string) => `/api/products/${encodeURIComponent(productId)}`,
} as const;
