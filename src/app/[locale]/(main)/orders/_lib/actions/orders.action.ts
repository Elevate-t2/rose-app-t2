"use server";

import { getOrders } from "../server/get-orders";
import type { OrdersResult } from "../types/order";

// Used by the "Load more" button: the browser cannot call getOrders directly (server-only).
export async function getOrdersPageAction(page: number): Promise<OrdersResult> {
  return getOrders({ page });
}
