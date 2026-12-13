"use client";

import type { ReactNode } from "react";
import { useFormatter, useTranslations } from "next-intl";

import { StatValueSkeleton } from "@/shared/components/skeletons/dashboard/stat-value.skeleton";
import {
  useStatisticsCurrency,
  useStatisticsTotal,
} from "@/shared/lib/apis/dashboard/queries/use-overview-stats";
import type { StatisticsTotal } from "@/shared/lib/types/dashboard/overview-statistics";
import { cn } from "@/shared/lib/utils/tailwindcn.utils";

type StatCardProps = {
  total: StatisticsTotal;
  icon: ReactNode;
  className: string;
  withCurrency?: boolean;
};

export function StatCard({ total, icon, className, withCurrency = false }: StatCardProps) {
  // Translation
  const t = useTranslations("overviewStats.stats");
  const format = useFormatter();

  // Query
  const { data: value, isPending, isError, refetch } = useStatisticsTotal(total);
  const { data: currency } = useStatisticsCurrency();

  // Functions
  const renderValue = () => {
    if (isPending) return <StatValueSkeleton label={t("loading")} />;

    if (isError) {
      return (
        <button
          type="button"
          onClick={() => refetch()}
          className="text-start text-sm font-medium text-text-danger underline-offset-2 hover:underline"
        >
          {t("totalError")}
        </button>
      );
    }

    return (
      <p className="text-2xl leading-none font-semibold">
        {format.number(value)}
        {withCurrency && currency && (
          <span className="ms-1.5 text-xs font-medium">{t("currency", { currency })}</span>
        )}
      </p>
    );
  };

  return (
    <li className={cn("flex h-32.25 flex-col justify-between rounded-lg p-4", className)}>
      <span aria-hidden="true">{icon}</span>

      <div className="flex flex-col gap-1">
        {renderValue()}
        <p className="text-base leading-6 font-medium text-text-plain">{t(total)}</p>
      </div>
    </li>
  );
}
