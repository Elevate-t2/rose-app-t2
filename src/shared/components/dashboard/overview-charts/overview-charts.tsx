import { OrdersStatusCard } from "./orders-status/orders-status-card";
import { RevenueCard } from "./revenue/revenue-card";

export function OverviewCharts() {
  return (
    <div className="grid gap-4 md:grid-cols-[17.25rem_1fr]">
      <OrdersStatusCard />
      <RevenueCard />
    </div>
  );
}
