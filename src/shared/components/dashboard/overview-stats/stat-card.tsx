"use client";

import type { ReactNode } from "react";
import { useFormatter, useTranslations } from "next-intl";

import { useStatisticsTotal } from "@/shared/lib/apis/dashboard/queries/use-overview-stats";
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

  // Functions
  const renderValue = () => {
    if (isPending) {
      return (
        <span role="status" className="block h-6 w-24 animate-pulse rounded-md bg-current/15">
          <span className="sr-only">{t("loading")}</span>
        </span>
      );
    }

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
        {withCurrency && <span className="ms-1.5 text-xs font-medium">{t("currency")}</span>}
      </p>
    );
  };

  return (
    <li className={cn("flex h-32.25 flex-col justify-between rounded-lg p-4", className)}>
      <span aria-hidden="true" className="[&>svg]:size-8 [&>svg]:stroke-[1.5]">
        {icon}
      </span>

      <div className="flex flex-col gap-1">
        {renderValue()}
        <p className="text-base leading-6 font-medium text-text-plain">{t(total)}</p>
      </div>
    </li>
  );
}
