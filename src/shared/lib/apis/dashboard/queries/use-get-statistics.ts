"use client";

import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";

import { getStatisticsAction } from "@/shared/lib/actions/dashboard/get-statistics.action";
import type { RevenuePeriod } from "@/shared/lib/types/dashboard/statistics";
import { statisticsKeys } from "../statistics.keys";

export function useGetStatistics(revenuePeriod: RevenuePeriod) {
  const { status } = useSession();

  return useQuery({
    queryKey: statisticsKeys.byPeriod(revenuePeriod),
    queryFn: async () => {
      const result = await getStatisticsAction(revenuePeriod);
      if (!result.success) throw new Error(result.error);
      return result.data;
    },
    enabled: status === "authenticated",
  });
}
