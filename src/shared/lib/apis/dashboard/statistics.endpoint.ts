import type { RevenuePeriod } from "@/shared/lib/types/dashboard/statistics";

export const STATISTICS_ENDPOINTS = {
  GET: (revenuePeriod: RevenuePeriod) => `/api/admin/statistics?revenuePeriod=${revenuePeriod}`,
} as const;
