import { ORDER_STATUS_GROUPS } from "@/shared/lib/constants/dashboard.constants";
import type {
  OrderStatusSummary,
  OrdersStatusSegment,
} from "@/shared/lib/types/dashboard/statistics";

// The percent is calculated from the counts, so the bubbles and the legend always match them.
export function getOrdersStatusSegments(orderStatus: OrderStatusSummary): OrdersStatusSegment[] {
  const { totalOrders } = orderStatus;

  return ORDER_STATUS_GROUPS.map((group) => {
    const { count } = orderStatus[group];
    const percent = totalOrders > 0 ? Math.round((count / totalOrders) * 100) : 0;

    return { group, count, percent };
  });
}
