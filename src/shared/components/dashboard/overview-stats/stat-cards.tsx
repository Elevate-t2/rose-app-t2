import { CircleDollarSign, ClipboardList, Package, ReceiptText } from "lucide-react";
import { useTranslations } from "next-intl";

import { dashboardFontClassName } from "@/shared/lib/fonts/dashboard.font";
import { cn } from "@/shared/lib/utils/tailwindcn.utils";
import { StatCard } from "./stat-card";

export function StatCards() {
  // Translation
  const t = useTranslations("overviewStats.stats");

  return (
    <section
      aria-label={t("statsLabel")}
      className={cn("h-full rounded-2xl bg-bg-plain p-6", dashboardFontClassName)}
    >
      <ul className="grid grid-cols-2 gap-4">
        <StatCard
          total="totalProducts"
          icon={<Package />}
          className="bg-bg-primary-fade text-stat-products"
        />
        <StatCard
          total="totalOrders"
          icon={<ReceiptText />}
          className="bg-bg-info/5 text-text-info"
        />
        <StatCard
          total="totalCategories"
          icon={<ClipboardList />}
          className="bg-stat-categories/5 text-stat-categories"
        />
        <StatCard
          total="totalRevenue"
          icon={<CircleDollarSign />}
          className="bg-stat-revenue/5 text-stat-revenue"
          withCurrency
        />
      </ul>
    </section>
  );
}
