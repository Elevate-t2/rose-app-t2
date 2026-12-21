import "server-only";

import { authorizedFetch } from "@/app/[locale]/account/lib/server/authorized-fetch";
import type { PaginatedPayload } from "@/types/product";
import { mapOrder } from "../mappers/map-order";
import type { ApiOrder, OrdersResult } from "../types/order";

const LIMIT = 10;

export async function getOrders(page = 1): Promise<OrdersResult> {
  const result = await authorizedFetch<PaginatedPayload<ApiOrder>>(
    `/api/orders?page=${page}&limit=${LIMIT}`
  );

  if (!result.ok) return result;

  return {
    ok: true,
    page: {
      orders: result.data.data.map(mapOrder),
      page,
      totalPages: result.data.metadata.totalPages,
    },
  };
}
