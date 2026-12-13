// Swagger does not document the statistics payload: these fields match the live admin response.
export interface StatisticsSummary {
  totalProducts: number;
  totalOrders: number;
  totalCategories: number;
  totalRevenue: number;
  currency: string;
}

export type StatisticsTotal = Exclude<keyof StatisticsSummary, "currency">;

export interface CategoryProductsCount {
  id: string;
  title: string;
  productCount: number;
}

export interface TopSellingProduct {
  productId: string;
  title: string;
  unitPrice: number;
  totalSales: number;
}

export interface LowStockProduct {
  id: string;
  title: string;
  stock: number;
}

// Adds the stats and lists parts to the shared statistics response type.
declare module "./statistics" {
  interface AdminStatistics {
    summary: StatisticsSummary;
    categories: CategoryProductsCount[];
    topSellingProducts: TopSellingProduct[];
    lowStockProducts: LowStockProduct[];
  }
}
