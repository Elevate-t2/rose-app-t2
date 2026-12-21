import Image from "next/image";
import { useFormatter, useTranslations } from "next-intl";

import type { OrderLine } from "../_lib/types/order";

const MAX_FRACTION_DIGITS = 2;

type OrderItemProps = {
  item: OrderLine;
};

export function OrderItem({ item }: OrderItemProps) {
  // Translation
  const t = useTranslations("orders");
  const tCommon = useTranslations("common");
  const format = useFormatter();

  // Variables
  const formattedTotal = format.number(Number(item.price) * item.quantity, {
    maximumFractionDigits: MAX_FRACTION_DIGITS,
  });

  return (
    <li className="flex min-h-36 overflow-hidden rounded-lg bg-bg-subtle">
      <div className="relative w-28 shrink-0 bg-bg-muted">
        {item.product.cover && (
          <Image
            src={item.product.cover}
            alt={item.product.title}
            fill
            sizes="112px"
            className="object-cover"
          />
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2 px-4 py-3">
        <h4 className="truncate text-lg font-semibold text-text-primary">{item.product.title}</h4>

        <p className="flex items-baseline gap-1">
          <span className="text-sm text-text-primary">{t("quantity", { count: item.quantity })}</span>
          <span className="text-xl font-bold text-text-soft">{formattedTotal}</span>
          <span className="text-sm text-text-soft">{tCommon("currency")}</span>
        </p>
      </div>
    </li>
  );
}
