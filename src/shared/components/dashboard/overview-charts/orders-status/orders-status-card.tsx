"use client";

import { useId } from "react";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";

import { useGetStatistics } from "@/shared/lib/apis/dashboard/queries/use-get-statistics";
import { getOrdersStatusSegments } from "@/shared/lib/utils/dashboard/orders-status.utils";
import { ChartCard } from "../chart-card";
import { ChartEmpty, ChartError, ChartLoading, ChartSkeleton } from "../chart-states";
import { OrdersStatusLegend } from "./orders-status-legend";

const OrdersStatusDonut = dynamic(() => import("./orders-status-donut"), {
  ssr: false,
  loading: () => <ChartSkeleton className="mx-auto size-42.75 flex-none rounded-full" />,
});

// The orders count does not change with the revenue period, so it reuses the monthly request.
const ORDERS_STATUS_PERIOD = "monthly";

export function OrdersStatusCard() {
  // Translation
  const t = useTranslations("dashboard.ordersStatus");

  // Query
  const { data: statistics, isPending, isError, refetch } = useGetStatistics(ORDERS_STATUS_PERIOD);

  // Variables
  const titleId = useId();
  const orderStatus = statistics?.orderStatus;
  const hasOrders = (orderStatus?.totalOrders ?? 0) > 0;
  const segments = orderStatus ? getOrdersStatusSegments(orderStatus) : [];

  // Functions
  const renderContent = () => {
    if (isPending) return <ChartLoading label={t("loading")} />;
    if (isError) return <ChartError message={t("error")} onRetry={() => refetch()} />;
    if (!hasOrders) return <ChartEmpty message={t("empty")} />;

    return (
      <>
        <OrdersStatusDonut segments={segments} />
        <OrdersStatusLegend segments={segments} />
      </>
    );
  };

  return (
    <ChartCard title={t("title")} titleId={titleId} headerClassName="justify-center">
      {renderContent()}
    </ChartCard>
  );
}
