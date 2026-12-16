// Swagger does not document the statistics payload: these fields match the live admin response.
export type RevenuePeriod = "monthly" | "week";

export type OrderStatusGroup = "completed" | "inProgress" | "canceled";

export interface OrderStatusCount {
  count: number;
  percent: number;
}

export type OrderStatusSummary = Record<OrderStatusGroup, OrderStatusCount> & {
  totalOrders: number;
};

export interface RevenuePoint {
  period: string;
  label: string;
  revenue: number;
}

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

export interface AdminStatistics {
  summary: StatisticsSummary;
  orderStatus: OrderStatusSummary;
  revenue: {
    period: RevenuePeriod;
    points: RevenuePoint[];
  };
  categories: CategoryProductsCount[];
  topSellingProducts: TopSellingProduct[];
  lowStockProducts: LowStockProduct[];
}

export interface OrdersStatusSegment extends OrderStatusCount {
  group: OrderStatusGroup;
}
