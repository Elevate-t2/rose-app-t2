import { useTranslations } from "next-intl";

import { ORDER_STATUS_COLORS } from "@/shared/lib/constants/dashboard.constants";
import type { OrdersStatusSegment } from "@/shared/lib/types/dashboard/statistics";

export function OrdersStatusLegend({ segments }: { segments: OrdersStatusSegment[] }) {
  // Translation
  const t = useTranslations("dashboard.ordersStatus");

  return (
    <ul className="flex flex-col gap-3.5 text-xs leading-none text-text-plain">
      {segments.map(({ group, count, percent }) => (
        <li key={group} className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.25 font-semibold">
            <span
              aria-hidden="true"
              className="size-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: ORDER_STATUS_COLORS[group] }}
            />
            {t(group)}
          </span>

          <span className="font-bold">{t("countWithPercentage", { count, percent })}</span>
        </li>
      ))}
    </ul>
  );
}
