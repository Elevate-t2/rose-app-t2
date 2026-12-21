import { useFormatter, useTranslations } from "next-intl";

import type { Order } from "../_lib/types/order";
import { OrderItems } from "./order-items";
import { StatusPill } from "./status-pill";

const MAX_FRACTION_DIGITS = 2;
const ORDER_NUMBER_LENGTH = 8;

// The API sends values like CASH_ON_DELIVERY: show them as they are, only easier to read.
function formatApiValue(value: string): string {
  return value.replaceAll("_", " ").toLowerCase();
}

type OrderCardProps = {
  order: Order;
};

export function OrderCard({ order }: OrderCardProps) {
  // Translation
  const t = useTranslations("orders");
  const tCommon = useTranslations("common");
  const format = useFormatter();

  // Variables
  const orderNumber = order.id.slice(0, ORDER_NUMBER_LENGTH).toUpperCase();
  const formattedTotal = format.number(Number(order.total), {
    maximumFractionDigits: MAX_FRACTION_DIGITS,
  });
  const formattedDate = format.dateTime(new Date(order.createdAt), {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <article className="overflow-hidden rounded-xl border border-border-soft bg-bg-muted">
      <header className="flex flex-wrap items-center justify-between gap-2 bg-bg-primary-strong px-4 py-3 text-text-inverse">
        <h2 className="text-2xl font-bold">{t("orderNumber", { number: orderNumber })}</h2>
        <p className="text-sm">
          {t("createdAt")}{" "}
          <time dateTime={order.createdAt} className="font-semibold">
            {formattedDate}
          </time>
        </p>
      </header>

      <div className="space-y-4 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xl text-text-plain">
            {t("totalPrice")}{" "}
            <strong className="font-bold">
              {formattedTotal} {tCommon("currency")}
            </strong>
          </p>

          <p className="flex items-center gap-2 text-sm font-semibold text-text-plain">
            {t("status")}
            <StatusPill tone="neutral">
              <span className="capitalize">{formatApiValue(order.status)}</span>
            </StatusPill>
          </p>
        </div>

        <hr className="border-border-soft" />

        <dl className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <dt className="font-semibold text-text-plain">{t("paymentMethod")}</dt>
            <dd className="capitalize text-text-soft">{formatApiValue(order.paymentMethod)}</dd>
          </div>

          <div className="flex items-center gap-2">
            <dt className="font-semibold text-text-plain">{t("paymentStatus")}</dt>
            <dd className="capitalize text-text-soft">{formatApiValue(order.paymentStatus)}</dd>
          </div>
        </dl>

        <section className="space-y-2">
          <h3 className="text-sm font-semibold text-text-plain">{t("orderItems")}</h3>
          <OrderItems items={order.orderItems} />
        </section>
      </div>
    </article>
  );
}
