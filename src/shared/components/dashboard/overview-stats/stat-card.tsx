"use client";

import type { ReactNode } from "react";
import { useFormatter, useTranslations } from "next-intl";

import { StatValueSkeleton } from "@/shared/components/skeletons/dashboard/stat-value.skeleton";
import { useStatisticsTotal } from "@/shared/lib/apis/dashboard/queries/use-overview-stats";
import type { StatisticsTotal } from "@/shared/lib/types/dashboard/statistics";
import { cn } from "@/shared/lib/utils/tailwindcn.utils";

type StatCardProps = {
  total: StatisticsTotal;
  icon: ReactNode;
  className: string;
  currency?: string;
};

export function StatCard({ total, icon, className, currency }: StatCardProps) {
  // Translation
  const t = useTranslations("dashboard.overviewStats.stats");
  const format = useFormatter();

  // Query
  const { data: value, isPending, isError, refetch } = useStatisticsTotal(total);

  // Functions
  const renderValue = () => {
    if (isPending) return <StatValueSkeleton label={t("loading")} />;

    if (isError) {
      // The wrapper announces the error; the button keeps its own role for the retry.
      return (
        <div role="alert">
          <button
            type="button"
            onClick={() => refetch()}
            className="text-start text-sm font-medium text-text-danger underline-offset-2 hover:underline"
          >
            {t("totalError")}
          </button>
        </div>
      );
    }

    return (
      <p className="text-2xl leading-none font-semibold">
        {format.number(value)}
        {currency && (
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
