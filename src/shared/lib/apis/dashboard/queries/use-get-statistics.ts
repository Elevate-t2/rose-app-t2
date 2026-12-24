"use client";

import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";

import type { RevenuePeriod } from "@/shared/lib/types/dashboard/statistics";
import { statisticsQueryOptions } from "../statistics.options";

export function useGetStatistics(revenuePeriod: RevenuePeriod) {
  const { status } = useSession();

  return useQuery({
    ...statisticsQueryOptions(revenuePeriod),
    enabled: status === "authenticated",
  });
}
