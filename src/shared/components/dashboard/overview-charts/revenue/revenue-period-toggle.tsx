"use client";

import { useTranslations } from "next-intl";

import { REVENUE_PERIODS } from "@/shared/lib/constants/dashboard.constants";
import type { RevenuePeriod } from "@/shared/lib/types/dashboard/statistics";
import { ToggleGroup, ToggleGroupItem } from "@/shared/ui/toggle-group";

type RevenuePeriodToggleProps = {
  value: RevenuePeriod;
  onValueChange: (revenuePeriod: RevenuePeriod) => void;
};

export function RevenuePeriodToggle({ value, onValueChange }: RevenuePeriodToggleProps) {
  // Translation
  const t = useTranslations("dashboard.revenue");

  // Functions
  // Only a known period is passed on. Clicking the active button again sends "", which is ignored.
  const handleValueChange = (nextValue: string) => {
    const nextPeriod = REVENUE_PERIODS.find((revenuePeriod) => revenuePeriod === nextValue);
    if (nextPeriod) onValueChange(nextPeriod);
  };

  return (
    <ToggleGroup
      type="single"
      value={value}
      onValueChange={handleValueChange}
      aria-label={t("periodLabel")}
      className="gap-2 rounded-none border-0 bg-transparent p-0"
    >
      {REVENUE_PERIODS.map((revenuePeriod) => (
        <ToggleGroupItem
          key={revenuePeriod}
          value={revenuePeriod}
          className="size-auto rounded-sm text-sm leading-none font-normal text-text-muted data-[state=on]:bg-transparent data-[state=on]:font-semibold data-[state=on]:text-bg-primary-strong dark:data-[state=on]:bg-transparent"
        >
          {t(revenuePeriod)}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
