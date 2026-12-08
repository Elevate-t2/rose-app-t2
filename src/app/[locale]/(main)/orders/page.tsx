import { getTranslations } from "next-intl/server";

import { redirect } from "@/i18n/navigation";
import { OrdersEmpty } from "./_components/orders-empty";
import { OrdersList } from "./_components/orders-list";
import { OrdersShell } from "./_components/orders-shell";
import { getOrders } from "./_lib/server/get-orders";

export default async function OrdersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const result = await getOrders();

  if (!result.ok && result.code === "unauthenticated") {
    redirect({ href: "/login", locale });
  }

  if (!result.ok) {
    const tErrors = await getTranslations("account.errors");
    return (
      <OrdersShell>
        <p role="alert" className="text-sm text-text-danger">
          {tErrors(result.code)}
        </p>
      </OrdersShell>
    );
  }

  if (result.page.orders.length === 0) {
    return (
      <OrdersShell>
        <OrdersEmpty />
      </OrdersShell>
    );
  }

  return (
    <OrdersShell>
      <OrdersList initialPage={result.page} />
    </OrdersShell>
  );
}
