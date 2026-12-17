import type { RevenuePeriod, RevenuePoint } from "@/shared/lib/types/dashboard/statistics";

const PERIOD_LABEL_FORMAT: Record<RevenuePeriod, Intl.DateTimeFormatOptions> = {
  monthly: { month: "short", timeZone: "UTC" },
  week: { weekday: "short", timeZone: "UTC" },
};

// The API label is English only ("Jan"), so the label is rebuilt from the date in the page language.
export function formatRevenuePeriod(
  point: RevenuePoint,
  revenuePeriod: RevenuePeriod,
  locale: string
): string {
  const date = new Date(point.period);

  // An invalid date makes Intl.DateTimeFormat throw, so the API label is shown instead.
  if (Number.isNaN(date.getTime())) return point.label;

  return new Intl.DateTimeFormat(locale, PERIOD_LABEL_FORMAT[revenuePeriod]).format(date);
}
