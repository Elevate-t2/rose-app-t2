import type { RevenuePeriod } from "@/shared/lib/types/dashboard/statistics";

export const statisticsKeys = {
  all: ["admin-statistics"] as const,
  byPeriod: (revenuePeriod: RevenuePeriod) => [...statisticsKeys.all, revenuePeriod] as const,
} as const;
