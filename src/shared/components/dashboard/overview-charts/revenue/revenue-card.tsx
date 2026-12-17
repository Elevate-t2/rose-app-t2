"use client";

import { useId, useState } from "react";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";

import { useGetStatistics } from "@/shared/lib/apis/dashboard/queries/use-get-statistics";
import { DEFAULT_REVENUE_PERIOD } from "@/shared/lib/constants/dashboard.constants";
import type { RevenuePeriod } from "@/shared/lib/types/dashboard/statistics";
import { ChartCard } from "../chart-card";
import { ChartEmpty, ChartError, ChartLoading, ChartSkeleton } from "../chart-states";
import { RevenuePeriodToggle } from "./revenue-period-toggle";

const RevenueAreaChart = dynamic(() => import("./revenue-area-chart"), {
  ssr: false,
  loading: () => <ChartSkeleton />,
});

export function RevenueCard() {
  // Translation
  const t = useTranslations("dashboard.revenue");

  // State
  const [revenuePeriod, setRevenuePeriod] = useState<RevenuePeriod>(DEFAULT_REVENUE_PERIOD);

  // Query
  const { data: statistics, isPending, isError, refetch } = useGetStatistics(revenuePeriod);

  // Variables
  const titleId = useId();
  const points = statistics?.revenue.points ?? [];
  const hasRevenue = points.some(({ revenue }) => revenue > 0);

  // Functions
  const renderContent = () => {
    if (isPending) return <ChartLoading label={t("loading")} />;
    if (isError) return <ChartError message={t("error")} onRetry={() => refetch()} />;
    if (!hasRevenue) return <ChartEmpty message={t("empty")} />;

    return <RevenueAreaChart points={points} revenuePeriod={revenuePeriod} />;
  };

  return (
    <ChartCard
      title={t("title")}
      titleId={titleId}
      className="px-6"
      action={<RevenuePeriodToggle value={revenuePeriod} onValueChange={setRevenuePeriod} />}
    >
      {renderContent()}
    </ChartCard>
  );
}
