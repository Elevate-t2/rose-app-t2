
import "server-only";

import { isNewProduct, parseGallery } from "@/shared/lib/utils/product";
import type {
    ApiResponse,
    Occasion,
    PaginatedPayload,
    Product,
    ProductDetails,
} from "@/types/product";

// Server-only API host. Never exposed to the browser.
const API_BASE_URL = process.env.API_URL;

type QueryValue = string | number | undefined;
type ProductListItem = Omit<Product, "cover"> & { cover: string | null };

const RELATED_PRODUCTS_LIMIT = 12;
const RELATED_PRODUCTS_FALLBACK_COVER = "/assets/images/logo.png";

export class ApiRequestError extends Error {
    constructor(
        public readonly status: number,
        url: string
    ) {
        super(`Request failed (${status}) for ${url}`);
        this.name = "ApiRequestError";
    }
}

export function buildUrl(
    path: string,
    query: Record<string, QueryValue> = {}
): string {
    if (!API_BASE_URL) {
        throw new Error("API_URL environment variable is not set");
    }

    const url = new URL(API_BASE_URL);
    const basePath = url.pathname.replace(/\/+$/, "").replace(/(?:\/api)+$/i, "");
    const resourcePath = path.replace(/^(?:\/api)+(?=\/)/i, "");

    url.pathname = `${basePath}/api${resourcePath}`;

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
        throw new ApiRequestError(response.status, url);
    }

    const body = (await response.json()) as ApiResponse<T>;

    if (body.status === false) {
        throw new Error(body.message || `Request failed for ${url}`);
    }

    return body.payload;
}

// Tags each product with a server-computed "isNew" flag.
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

export async function fetchProductById(id: string): Promise<ProductDetails> {
    const productId = id.trim();

    if (!productId) {
        throw new Error("Product ID is required");
    }

    const url = buildUrl(`/products/${encodeURIComponent(productId)}`);
    const payload = await fetchJson<{ product: ProductDetails }>(url);

    return payload.product;
}

async function fetchRelatedProductsByFilter(
    productId: string,
    filter: { categoryId: string } | { subCategoryId: string }
): Promise<Product[]> {
    const url = buildUrl("/products", {
        page: 1,
        limit: RELATED_PRODUCTS_LIMIT + 1,
        ...filter,
    });

    const payload = await fetchJson<PaginatedPayload<ProductListItem>>(url);

    const uniqueProducts = new Map(
        payload.data
            .filter((product) => product.id !== productId)
            .map((product) => [product.id, product] as const)
    );

    return [...uniqueProducts.values()]
        .slice(0, RELATED_PRODUCTS_LIMIT)
        .map((product): Product => ({
            ...product,
            cover:
                product.cover ||
                parseGallery(product.gallery)[0] ||
                RELATED_PRODUCTS_FALLBACK_COVER,
        }));
}

export async function fetchRelatedProducts({
    productId,
    categoryId,
    subCategoryId,
}: {
    productId: string;
    categoryId: string;
    subCategoryId: string | null;
}): Promise<Product[]> {
    const currentProductId = productId.trim();
    const normalizedCategoryId = categoryId.trim();
    const normalizedSubCategoryId = subCategoryId?.trim();

    if (!currentProductId || (!normalizedSubCategoryId && !normalizedCategoryId)) {
        return [];
    }

    let relatedProducts: Product[] = [];

    if (normalizedSubCategoryId) {
        relatedProducts = await fetchRelatedProductsByFilter(currentProductId, {
            subCategoryId: normalizedSubCategoryId,
        });
    }

    if (relatedProducts.length === 0 && normalizedCategoryId) {
        relatedProducts = await fetchRelatedProductsByFilter(currentProductId, {
            categoryId: normalizedCategoryId,
        });
    }

    return withNewFlag(relatedProducts);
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

// Products page: one page of products filtered by the URL query
export async function fetchProductsPage(
    query: Record<string, QueryValue>
): Promise<PaginatedPayload<Product>> {
    const url = buildUrl("/api/products", query);
    const payload = await fetchJson<PaginatedPayload<Product>>(url);

    return { data: withNewFlag(payload.data), metadata: payload.metadata };
}
