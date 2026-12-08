import "server-only";

import { authorizedFetch } from "@/app/[locale]/account/lib/server/authorized-fetch";
import type { PaginatedPayload } from "@/types/product";
import { mapOrder } from "../mappers/map-order";
import type { ApiOrder, OrdersResult } from "../types/order";

const ORDERS_PATH = "/api/orders";
const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;

type GetOrdersParams = {
  page?: number;
  limit?: number;
};

export async function getOrders({
  page = DEFAULT_PAGE,
  limit = DEFAULT_LIMIT,
}: GetOrdersParams = {}): Promise<OrdersResult> {
  const result = await authorizedFetch<PaginatedPayload<ApiOrder>>(
    `${ORDERS_PATH}?page=${page}&limit=${limit}`
  );

  if (!result.ok) return result;

  const { data = [], metadata } = result.data ?? {};

  return {
    ok: true,
    page: {
      orders: data.map(mapOrder),
      page: metadata?.page ?? page,
      totalPages: metadata?.totalPages ?? DEFAULT_PAGE,
    },
  };
}
