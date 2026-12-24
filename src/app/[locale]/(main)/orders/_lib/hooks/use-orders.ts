"use client";

import { useInfiniteQuery } from "@tanstack/react-query";

import { getOrdersPageAction } from "../actions/orders.action";
import type { OrdersPage } from "../types/order";

const FIRST_PAGE = 1;
const STALE_TIME_MS = 60_000;

// The server already loaded the first page, so it is the initial data (no second request on mount).
export function useOrders(initialPage: OrdersPage) {
  return useInfiniteQuery({
    queryKey: ["orders"],
    queryFn: async ({ pageParam }) => {
      const result = await getOrdersPageAction(pageParam);

      if (!result.ok) throw new Error(result.code);

      return result.page;
    },
    initialPageParam: FIRST_PAGE,
    initialData: { pages: [initialPage], pageParams: [FIRST_PAGE] },
    staleTime: STALE_TIME_MS,
    getNextPageParam: (lastPage) =>
      lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
  });
}
