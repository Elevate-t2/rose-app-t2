import type { RevenuePeriod } from "@/shared/lib/types/dashboard/statistics";

const PERIOD_LABEL_FORMAT: Record<RevenuePeriod, Intl.DateTimeFormatOptions> = {
  monthly: { month: "short", timeZone: "UTC" },
  week: { weekday: "short", timeZone: "UTC" },
};

// The API label is English only ("Jan"), so the label is rebuilt from the date in the page language.
export function formatRevenuePeriod(
  period: string,
  revenuePeriod: RevenuePeriod,
  locale: string
): string {
  return new Intl.DateTimeFormat(locale, PERIOD_LABEL_FORMAT[revenuePeriod]).format(
    new Date(period)
  );
}
