import { Check } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";

import {
  DELIVERY_STATUS_DISPLAY,
  ORDER_STATUS_TONE,
  PAYMENT_METHOD_ICON,
} from "../_lib/order-display";
import type { OrderView } from "../_lib/types/order";
import { OrderItems } from "./order-items";
import { StatusPill } from "./status-pill";

// Fixed zone so the server and the browser print the same time (no hydration mismatch).
const ORDER_TIME_ZONE = "Africa/Cairo";
const MAX_FRACTION_DIGITS = 2;

type OrderCardProps = {
  order: OrderView;
};

export function OrderCard({ order }: OrderCardProps) {
  // Translation
  const t = useTranslations("orders");
  const format = useFormatter();

  // Variables
  const delivery = DELIVERY_STATUS_DISPLAY[order.deliveryStatus];
  const DeliveryIcon = delivery.icon;
  const PaymentIcon = PAYMENT_METHOD_ICON[order.paymentMethod];
  const formattedTotal = format.number(order.total, { maximumFractionDigits: MAX_FRACTION_DIGITS });
  const formattedDate = format.dateTime(new Date(order.createdAt), {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: ORDER_TIME_ZONE,
  });

  return (
    <article className="overflow-hidden rounded-xl border border-border-soft bg-bg-muted">
      <header className="flex flex-wrap items-center justify-between gap-2 bg-bg-primary-strong px-4 py-3 text-text-inverse">
        <h2 className="text-2xl font-bold">{t("orderNumber", { number: order.number })}</h2>
        <p className="text-sm">
          {t("createdAt")}{" "}
          <time dateTime={order.createdAt} className="font-semibold">
            {formattedDate}
          </time>
        </p>
      </header>

      <div className="space-y-4 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-xl text-text-plain">
              {t("totalPrice")}{" "}
              <strong className="font-bold">
                {formattedTotal} {t("currency")}
              </strong>
            </p>
            {order.isPaid && (
              <StatusPill tone="success" icon={Check}>
                {t("paid")}
              </StatusPill>
            )}
          </div>

          <p className="flex items-center gap-2 text-sm font-semibold text-text-plain">
            {t("status")}
            <StatusPill tone={ORDER_STATUS_TONE[order.status]}>
              {t(`statusValue.${order.status}`)}
            </StatusPill>
          </p>
        </div>

        <hr className="border-border-soft" />

        <dl className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <dt className="font-semibold text-text-plain">{t("paymentMethod")}</dt>
            <dd className="flex items-center gap-1 text-text-soft">
              <PaymentIcon aria-hidden="true" className="size-4" />
              {t(`paymentValue.${order.paymentMethod}`)}
            </dd>
          </div>

          <div className="flex items-center gap-2">
            <dt className="font-semibold text-text-plain">{t("deliveryStatus")}</dt>
            <dd className={`flex items-center gap-1 ${delivery.className}`}>
              <DeliveryIcon aria-hidden="true" className="size-4" />
              {t(`deliveryValue.${order.deliveryStatus}`)}
            </dd>
          </div>
        </dl>

        <section className="space-y-2">
          <h3 className="text-sm font-semibold text-text-plain">{t("orderItems")}</h3>
          <OrderItems items={order.items} />
        </section>
      </div>
    </article>
  );
}
