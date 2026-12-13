"use client";

import { useFormatter, useTranslations } from "next-intl";

import { OverviewListSkeleton } from "@/shared/components/skeletons/dashboard/overview-list.skeleton";
import {
  useStatisticsCurrency,
  useTopSellingProducts,
} from "@/shared/lib/apis/dashboard/queries/use-overview-stats";
import {
  DEFAULT_CURRENCY,
  TOP_SELLING_HIGHLIGHTS,
} from "@/shared/lib/constants/overview-stats.constant";
import { cn } from "@/shared/lib/utils/tailwindcn.utils";
import { ScrollArea } from "@/shared/ui/scroll-area";
import { ListCard } from "./list-card";
import { ListEmpty, ListError } from "./list-states";

export function TopSellingCard({ className }: { className?: string }) {
  // Translation
  const t = useTranslations("overviewStats.topSelling");
  const format = useFormatter();

  // Query
  const { data: products, isPending, isError, refetch } = useTopSellingProducts();
  const { data: currency = DEFAULT_CURRENCY } = useStatisticsCurrency();

  // Functions
  const renderContent = () => {
    if (isPending) return <OverviewListSkeleton label={t("loading")} />;
    if (isError) return <ListError message={t("error")} onRetry={() => refetch()} />;
    if (products.length === 0) return <ListEmpty message={t("empty")} />;

    return (
      <ScrollArea className="min-h-0 flex-1">
        <ol className="flex flex-col gap-2.5 pe-3">
          {products.map(({ productId, title, unitPrice, totalSales }, index) => (
            <li
              key={productId}
              className={cn(
                "flex items-center justify-between gap-3 rounded-xs bg-bg-muted px-2.5 py-1.5 text-text-plain",
                TOP_SELLING_HIGHLIGHTS[index]
              )}
            >
              <p className="flex min-w-0 items-baseline gap-1">
                <span
                  title={title}
                  className={cn(
                    "truncate text-base leading-compact",
                    index < TOP_SELLING_HIGHLIGHTS.length && "font-medium"
                  )}
                >
                  {title}
                </span>
                <span className="shrink-0 text-2xs">
                  {t("price", { price: format.number(unitPrice), currency })}
                </span>
              </p>

              <p className="shrink-0 text-sm leading-compact">
                {t.rich("sales", {
                  count: totalSales,
                  bold: (chunks) => <span className="font-bold">{chunks}</span>,
                })}
              </p>
            </li>
          ))}
        </ol>
      </ScrollArea>
    );
  };

  return (
    <ListCard title={t("title")} titleId="top-selling-title" className={className}>
      {renderContent()}
    </ListCard>
  );
}
