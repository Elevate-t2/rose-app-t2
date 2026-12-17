import type { OrderStatusGroup, RevenuePeriod } from "@/shared/lib/types/dashboard/statistics";

export const ORDER_STATUS_GROUPS: OrderStatusGroup[] = ["completed", "inProgress", "canceled"];

export const ORDER_STATUS_COLORS: Record<OrderStatusGroup, string> = {
  completed: "var(--bg-success)",
  inProgress: "var(--bg-info)",
  canceled: "var(--bg-danger)",
};

export const REVENUE_COLOR = "var(--bg-primary-strong)";

export const REVENUE_PERIODS: RevenuePeriod[] = ["monthly", "week"];

export const DEFAULT_REVENUE_PERIOD: RevenuePeriod = "monthly";
