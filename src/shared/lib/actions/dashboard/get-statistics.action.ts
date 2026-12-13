"use server";

import { authorizedFetch } from "@/app/[locale]/account/lib/server/authorized-fetch";
import { STATISTICS_ENDPOINTS } from "@/shared/lib/apis/dashboard/statistics.endpoint";
import type { AdminStatistics, RevenuePeriod } from "@/shared/lib/types/dashboard/statistics";

export async function getStatisticsAction(
  revenuePeriod: RevenuePeriod
): Promise<{ success: true; data: AdminStatistics } | { success: false; error: string }> {
  const result = await authorizedFetch<AdminStatistics>(STATISTICS_ENDPOINTS.GET(revenuePeriod));

  if (!result.ok) {
    return { success: false, error: result.code };
  }

  return { success: true, data: result.data };
}
