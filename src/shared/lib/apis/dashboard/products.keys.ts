import type { DashboardProductsParams } from "@/shared/lib/types/dashboard/products";

export const dashboardProductsKeys = {
  all: ["dashboard-products"] as const,
  list: (params: DashboardProductsParams) => [...dashboardProductsKeys.all, params] as const,
} as const;
