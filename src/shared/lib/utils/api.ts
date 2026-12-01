import "server-only";

import { isNewProduct } from "@/shared/lib/utils/product";
import type {
  ApiResponse,
  Occasion,
  PaginatedPayload,
  Product,
} from "@/types/product";

type QueryValue = string | number | undefined;

function getApiBaseUrl(): string {
  const apiUrl = process.env.API_URL;

  if (!apiUrl) {
    throw new Error("API_URL is not configured");
  }

  return apiUrl;
}

export function buildUrl(path: string, query: Record<string, QueryValue> = {}): string {
  const url = new URL(getApiBaseUrl());
  const basePath = url.pathname.replace(/\/+$/, "");
  const endpointPath =
    basePath.endsWith("/api") && path.startsWith("/api/")
      ? path.slice("/api".length)
      : path;

  url.pathname = `${basePath}${endpointPath}`;

  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== "") {
      url.searchParams.set(key, String(value));
    }
  }

  return url.toString();
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    headers: { Accept: "application/json" },
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error(`Request failed (${response.status}) for ${url}`);
  }

  const body = (await response.json()) as ApiResponse<T>;

  if (body.status === false) {
    throw new Error(body.message || `Request failed for ${url}`);
  }

  return body.payload;
}

// Tags each product with a server-computed "isNew" flag so components never
// call Date.now() during render (which breaks purity and hydration).
function withNewFlag(products: Product[]): Product[] {
  const nowMs = Date.now();
  return products.map((product) => ({
    ...product,
    isNew: isNewProduct(product.createdAt, nowMs),
  }));
}

async function fetchProducts(
  sortBy: "bestSelling" | "mostPopular",
  query: Record<string, QueryValue>
): Promise<Product[]> {
  const url = buildUrl("/api/products", {
    sortBy,
    sortOrder: "desc",
    ...query,
  });
  const payload = await fetchJson<PaginatedPayload<Product> | Product[]>(url);
  const products = Array.isArray(payload) ? payload : (payload.data ?? []);
  return withNewFlag(products);
}

export async function fetchBestSellingProducts(limit = 10): Promise<Product[]> {
  return fetchProducts("bestSelling", { limit });
}

export async function fetchMostPopularProducts(
  occasionId?: string,
  limit = 12
): Promise<Product[]> {
  return fetchProducts("mostPopular", { occasionId, limit });
}

export async function fetchOccasions(limit = 4): Promise<Occasion[]> {
  const url = buildUrl("/api/occasions", { limit });
  const payload = await fetchJson<PaginatedPayload<Occasion> | Occasion[]>(url);
  return Array.isArray(payload) ? payload : (payload.data ?? []);
}

export async function fetchCatalogProducts(
  query: Record<string, QueryValue> = {}
): Promise<Product[]> {
  const url = buildUrl("/api/products", { limit: 20, ...query });
  const payload = await fetchJson<PaginatedPayload<Product> | Product[]>(url);
  const products = Array.isArray(payload) ? payload : (payload.data ?? []);
  return withNewFlag(products);
}
