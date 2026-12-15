import "server-only";

import { authorizedFetch } from "@/app/[locale]/account/lib/server/authorized-fetch";
import type { PaginatedPayload } from "@/types/product";
import { mapOrder } from "../mappers/map-order";
import type { ApiOrder, OrdersResult } from "../types/order";

const LIMIT = 10;

// The list endpoint returns products without rating, so each order is
// completed from GET /api/orders/{id}. If that call fails, keep the list data.
async function withDetails(order: ApiOrder): Promise<ApiOrder> {
  const result = await authorizedFetch<{ order: ApiOrder }>(`/api/orders/${order.id}`);
  return result.ok ? result.data.order : order;
}

export async function getOrders(page = 1): Promise<OrdersResult> {
  const result = await authorizedFetch<PaginatedPayload<ApiOrder>>(
    `/api/orders?page=${page}&limit=${LIMIT}`
  );

  if (!result.ok) return result;

  const orders = await Promise.all(result.data.data.map(withDetails));

  return {
    ok: true,
    page: {
      orders: orders.map(mapOrder),
      page,
      totalPages: result.data.metadata.totalPages,
    },
  };
}
