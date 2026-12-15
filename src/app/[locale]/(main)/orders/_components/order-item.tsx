import { Star } from "lucide-react";
import Image from "next/image";
import { useFormatter, useTranslations } from "next-intl";

import type { OrderItemView } from "../_lib/types/order";

const MAX_FRACTION_DIGITS = 2;

type OrderItemProps = {
  item: OrderItemView;
};

export function OrderItem({ item }: OrderItemProps) {
  // Translation
  const t = useTranslations("orders");
  const format = useFormatter();

  // Variables
  const formattedRating = format.number(item.rating, { maximumFractionDigits: 1 });
  const formattedTotal = format.number(item.lineTotal, {
    maximumFractionDigits: MAX_FRACTION_DIGITS,
  });

  return (
    <li className="flex min-h-36 overflow-hidden rounded-lg bg-bg-subtle">
      <div className="relative w-28 shrink-0 bg-bg-muted">
        {item.cover && (
          <Image src={item.cover} alt={item.title} fill sizes="112px" className="object-cover" />
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2 px-4 py-3">
        <div className="space-y-1">
          <h4 className="truncate text-lg font-semibold text-text-primary">{item.title}</h4>
          <p className="flex flex-wrap items-center gap-1 text-sm text-text-plain">
            <Star aria-hidden="true" className="size-4 fill-bg-warning text-bg-warning" />
            {t("ratingOutOf", { rating: formattedRating })}
            <span className="text-text-info">{t("ratingsCount", { count: item.ratings })}</span>
          </p>
        </div>

        <p className="flex items-baseline gap-1">
          <span className="text-sm text-text-primary">{t("quantity", { count: item.quantity })}</span>
          <span className="text-xl font-bold text-text-soft">{formattedTotal}</span>
          <span className="text-sm text-text-soft">{t("currency")}</span>
        </p>
      </div>
    </li>
  );
}
