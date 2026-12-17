import type { RevenuePeriod } from "@/shared/lib/types/dashboard/statistics";

// The stats and lists do not depend on the revenue period, so they share the monthly request with the charts.
export const OVERVIEW_STATS_PERIOD: RevenuePeriod = "monthly";

// Used only when the API response has no currency.
export const DEFAULT_CURRENCY = "EGP";

// Confirmed by the mentor: a stock of 5 or less is shown in red.
export const LOW_STOCK_DANGER_MAX = 5;

// Gold, silver and bronze rows for ranks 1 to 3.
export const TOP_SELLING_HIGHLIGHTS = [
  "bg-linear-to-r from-rank-gold/25 to-rank-gold/10 rtl:bg-linear-to-l",
  "bg-linear-to-r from-rank-silver/25 to-rank-silver/10 rtl:bg-linear-to-l",
  "bg-linear-to-r from-rank-bronze/25 to-rank-bronze/10 rtl:bg-linear-to-l",
] as const;
