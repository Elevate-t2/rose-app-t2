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

export interface AdminStatistics {
  orderStatus: OrderStatusSummary;
  revenue: {
    period: RevenuePeriod;
    points: RevenuePoint[];
  };
}

export interface OrdersStatusSegment extends OrderStatusCount {
  group: OrderStatusGroup;
}
