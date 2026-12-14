import { queryOptions } from "@tanstack/react-query";

import { getStatisticsAction } from "@/shared/lib/actions/dashboard/get-statistics.action";
import type { RevenuePeriod } from "@/shared/lib/types/dashboard/statistics";
import { statisticsKeys } from "./statistics.keys";

// The one source for the statistics request: the charts and the overview stats hooks both spread it.
export function statisticsQueryOptions(revenuePeriod: RevenuePeriod) {
  return queryOptions({
    queryKey: statisticsKeys.byPeriod(revenuePeriod),
    queryFn: async () => {
      const result = await getStatisticsAction(revenuePeriod);
      if (!result.success) throw new Error(result.error);
      return result.data;
    },
  });
}
