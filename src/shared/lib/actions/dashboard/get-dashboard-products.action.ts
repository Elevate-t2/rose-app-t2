"use server";

import { z } from "zod";

// TODO: import from "@/shared/lib/server/authorized-fetch" once the shared copy is merged into the sprint branch.
import { authorizedFetch } from "@/app/[locale]/account/lib/server/authorized-fetch";
import { PRODUCTS_ENDPOINTS } from "@/shared/lib/apis/dashboard/products.endpoint";
import {
  PRODUCTS_MAX_LIMIT,
  PRODUCTS_SEARCH_MAX_LENGTH,
} from "@/shared/lib/constants/dashboard-products.constant";
import type {
  DashboardProduct,
  DashboardProductsPage,
  DashboardProductsParams,
} from "@/shared/lib/types/dashboard/products";
import type { Product } from "@/types/product";

type ProductsListPayload = {
  data: Product[];
  metadata: { total: number };
};

const productsParamsSchema = z.object({
  page: z.number().int().positive(),
  limit: z.number().int().positive().max(PRODUCTS_MAX_LIMIT),
  search: z.string().trim().max(PRODUCTS_SEARCH_MAX_LENGTH),
});

function toDashboardProduct(product: Product): DashboardProduct {
  return {
    id: product.id,
    title: product.title,
    price: Number(product.price) || 0,
    stock: product.stock,
    sales: product._count?.orderItems ?? 0,
    rating: product.rating,
    ratingsCount: product.ratings,
  };
}

function buildProductsQuery({ page, limit, search }: DashboardProductsParams) {
  const query = new URLSearchParams({ page: String(page), limit: String(limit) });
  if (search) query.set("search", search);

  return query.toString();
}

export async function getDashboardProductsAction(
  params: DashboardProductsParams
): Promise<{ success: true; data: DashboardProductsPage } | { success: false; error: string }> {
  const parsedParams = productsParamsSchema.safeParse(params);
  if (!parsedParams.success) {
    return { success: false, error: "badRequest" };
  }

  const result = await authorizedFetch<ProductsListPayload>(
    PRODUCTS_ENDPOINTS.LIST(buildProductsQuery(parsedParams.data))
  );

  if (!result.ok) {
    return { success: false, error: result.code };
  }

  if (!result.data?.data) {
    return { success: false, error: "unknown" };
  }

  // Send only the table fields to the browser, not the whole product.
  return {
    success: true,
    data: {
      products: result.data.data.map(toDashboardProduct),
      total: result.data.metadata?.total ?? 0,
    },
  };
}
