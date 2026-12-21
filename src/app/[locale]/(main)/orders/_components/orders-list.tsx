"use client";

import { useTranslations } from "next-intl";

import { Button } from "@/shared/ui/button";
import { useOrders } from "../_lib/hooks/use-orders";
import type { OrdersPage, OrderView } from "../_lib/types/order";
import { OrderCard } from "./order-card";

type OrdersListProps = {
  initialPage: OrdersPage;
};

// A new order can shift the pages, so the same order may come twice: keep the first one.
function getUniqueOrders(pages: OrdersPage[]): OrderView[] {
  const orders = pages.flatMap((page) => page.orders);
  return orders.filter((order, index) => orders.findIndex((o) => o.id === order.id) === index);
}

export function OrdersList({ initialPage }: OrdersListProps) {
  // Translation
  const t = useTranslations("orders");

  // Data
  const { data, hasNextPage, isFetchingNextPage, isFetchNextPageError, fetchNextPage } =
    useOrders(initialPage);

  // Variables
  const orders = getUniqueOrders(data.pages);

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}

      {isFetchNextPageError && (
        <p role="alert" className="text-center text-sm text-text-danger">
          {t("loadMoreError")}
        </p>
      )}

      {hasNextPage && (
        <Button
          type="button"
          variant="outline"
          loading={isFetchingNextPage}
          onClick={() => fetchNextPage()}
          className="w-full"
        >
          {t("loadMore")}
        </Button>
      )}
    </div>
  );
}
