import { OrdersShell } from "./_components/orders-shell";
import { OrdersSkeleton } from "./_components/orders-skeleton";

export default function OrdersLoading() {
  return (
    <OrdersShell>
      <OrdersSkeleton />
    </OrdersShell>
  );
}
