"use client";

import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";

import {
  PRODUCTS_PAGE_LIMIT,
  PRODUCTS_SEARCH_PARAM,
} from "@/shared/lib/constants/dashboard-products.constant";
import type { DashboardProductsParams } from "@/shared/lib/types/dashboard/products";
import { parsePaginationParams } from "@/shared/ui/pagination";
import { dashboardProductsQueryOptions } from "../products.options";

// The URL is the source of truth, so a refresh keeps the page and the search.
function useDashboardProductsParams(): DashboardProductsParams {
  const searchParams = useSearchParams();
  const { page, limit } = parsePaginationParams(
    {
      page: searchParams.get("page") ?? undefined,
      limit: searchParams.get("limit") ?? undefined,
    },
    PRODUCTS_PAGE_LIMIT
  );

  return { page, limit, search: searchParams.get(PRODUCTS_SEARCH_PARAM)?.trim() ?? "" };
}

export function useDashboardProducts() {
  const params = useDashboardProductsParams();
  const query = useQuery(dashboardProductsQueryOptions(params));

  return { ...query, params };
}
