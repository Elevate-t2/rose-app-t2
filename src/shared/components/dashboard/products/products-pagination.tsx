"use client";

import { useDashboardProducts } from "@/shared/lib/apis/dashboard/queries/use-dashboard-products";
import { PRODUCTS_PAGE_LIMIT } from "@/shared/lib/constants/dashboard-products.constant";
import { PaginationControls } from "@/shared/ui/pagination";

// Reads the same cached request as the list, so it adds no extra call.
export function ProductsPagination() {
  // Query
  const { data } = useDashboardProducts();

  // The total is unknown until the first answer, and a wrong total would move the page in the URL.
  if (!data) return null;

  return <PaginationControls totalItems={data.total} defaultLimit={PRODUCTS_PAGE_LIMIT} />;
}
