"use client";

import { CircleDollarSign, ClipboardList, Package, ReceiptText } from "lucide-react";
import { useTranslations } from "next-intl";

import { useStatisticsCurrency } from "@/shared/lib/apis/dashboard/queries/use-overview-stats";
import { cn } from "@/shared/lib/utils/tailwindcn.utils";
import { StatCard } from "./stat-card";

const ICON_CLASS = "size-8";
const ICON_STROKE = 1.5;

export function StatCards({ className }: { className?: string }) {
  // Translation
  const t = useTranslations("dashboard.overviewStats.stats");

  // Queries
  const { data: currency } = useStatisticsCurrency();

  return (
    <section
      aria-label={t("statsLabel")}
      className={cn("h-full rounded-2xl bg-bg-plain p-6", className)}
    >
      <ul className="grid grid-cols-2 gap-4">
        <StatCard
          total="totalProducts"
          icon={<Package className={ICON_CLASS} strokeWidth={ICON_STROKE} />}
          className="bg-bg-primary-fade text-stat-products"
        />
        <StatCard
          total="totalOrders"
          icon={<ReceiptText className={ICON_CLASS} strokeWidth={ICON_STROKE} />}
          className="bg-bg-info/5 text-text-info"
        />
        <StatCard
          total="totalCategories"
          icon={<ClipboardList className={ICON_CLASS} strokeWidth={ICON_STROKE} />}
          className="bg-stat-categories/5 text-stat-categories"
        />
        <StatCard
          total="totalRevenue"
          icon={<CircleDollarSign className={ICON_CLASS} strokeWidth={ICON_STROKE} />}
          className="bg-stat-revenue/5 text-stat-revenue"
          currency={currency}
        />
      </ul>
    </section>
  );
}
