"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

import { Button } from "@/shared/ui/button";
import { getOrdersPageAction } from "../_lib/actions/orders.action";
import type { OrdersPage, OrderView } from "../_lib/types/order";
import { OrderCard } from "./order-card";

type OrdersListProps = {
  initialPage: OrdersPage;
};

export function OrdersList({ initialPage }: OrdersListProps) {
  // Translation
  const t = useTranslations("orders");

  // State
  const [orders, setOrders] = useState<OrderView[]>(initialPage.orders);
  const [currentPage, setCurrentPage] = useState(initialPage.page);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasLoadError, setHasLoadError] = useState(false);

  // Variables
  const hasMore = currentPage < initialPage.totalPages;

  // Functions
  async function loadMore(): Promise<void> {
    setIsLoadingMore(true);
    setHasLoadError(false);

    const nextPage = currentPage + 1;
    const result = await getOrdersPageAction(nextPage);

    if (result.ok) {
      // Skip orders we already have (a new order can shift the pages).
      setOrders((current) => {
        const knownIds = new Set(current.map((order) => order.id));
        return [...current, ...result.page.orders.filter((order) => !knownIds.has(order.id))];
      });
      setCurrentPage(nextPage);
    } else {
      setHasLoadError(true);
    }

    setIsLoadingMore(false);
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}

      {hasLoadError && (
        <p role="alert" className="text-center text-sm text-text-danger">
          {t("loadMoreError")}
        </p>
      )}

      {hasMore && (
        <Button type="button" variant="outline" loading={isLoadingMore} onClick={loadMore} className="w-full">
          {t("loadMore")}
        </Button>
      )}
    </div>
  );
}
