"use client";

import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";

import {
  DEFAULT_CURRENCY,
  OVERVIEW_STATS_PERIOD,
} from "@/shared/lib/constants/overview-stats.constant";
import type { StatisticsTotal } from "@/shared/lib/types/dashboard/overview-statistics";
import type { AdminStatistics } from "@/shared/lib/types/dashboard/statistics";
import { statisticsQueryOptions } from "../statistics.options";

// Every card reads its own part of the same cached response, so one bad part only breaks its own card.
function useStatisticsPart<TPart>(pick: (statistics: AdminStatistics) => TPart | undefined) {
  const { status } = useSession();

  return useQuery({
    ...statisticsQueryOptions(OVERVIEW_STATS_PERIOD),
    select: (statistics) => {
      const part = pick(statistics);
      if (part === undefined || part === null) throw new Error("missingStatisticsPart");
      return part;
    },
    enabled: status === "authenticated",
  });
}

export function useStatisticsTotal(total: StatisticsTotal) {
  return useStatisticsPart((statistics) => statistics.summary?.[total]);
}

export function useStatisticsCurrency() {
  return useStatisticsPart((statistics) => statistics.summary?.currency ?? DEFAULT_CURRENCY);
}

export function useCategoriesProducts() {
  return useStatisticsPart((statistics) => statistics.categories);
}

export function useTopSellingProducts() {
  return useStatisticsPart((statistics) => statistics.topSellingProducts);
}

export function useLowStockProducts() {
  return useStatisticsPart((statistics) => statistics.lowStockProducts);
}
