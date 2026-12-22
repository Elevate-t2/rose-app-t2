import { keepPreviousData, queryOptions } from "@tanstack/react-query";

import { getDashboardProductsAction } from "@/shared/lib/actions/dashboard/get-dashboard-products.action";
import type { DashboardProductsParams } from "@/shared/lib/types/dashboard/products";
import { dashboardProductsKeys } from "./products.keys";

export function dashboardProductsQueryOptions(params: DashboardProductsParams) {
  return queryOptions({
    queryKey: dashboardProductsKeys.list(params),
    queryFn: async () => {
      const result = await getDashboardProductsAction(params);
      if (!result.success) throw new Error(result.error);
      return result.data;
    },
    // Keep the current rows on screen while the next page or search result loads.
    placeholderData: keepPreviousData,
  });
}
