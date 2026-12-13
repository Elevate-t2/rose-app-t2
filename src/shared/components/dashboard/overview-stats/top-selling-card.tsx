"use client";

import { useFormatter, useTranslations } from "next-intl";

import { useTopSellingProducts } from "@/shared/lib/apis/dashboard/queries/use-overview-stats";
import { TOP_SELLING_HIGHLIGHTS } from "@/shared/lib/constants/overview-stats.constant";
import { cn } from "@/shared/lib/utils/tailwindcn.utils";
import { ScrollArea } from "@/shared/ui/scroll-area";
import { ListCard } from "./list-card";
import { ListEmpty, ListError, ListLoading } from "./list-states";

export function TopSellingCard() {
  // Translation
  const t = useTranslations("overviewStats.topSelling");
  const format = useFormatter();

  // Query
  const { data: products, isPending, isError, refetch } = useTopSellingProducts();

  // Functions
  const renderContent = () => {
    if (isPending) return <ListLoading label={t("loading")} />;
    if (isError) return <ListError message={t("error")} onRetry={() => refetch()} />;
    if (products.length === 0) return <ListEmpty message={t("empty")} />;

    return (
      <ScrollArea className="min-h-0 flex-1">
        <ol className="flex flex-col gap-2.5 pe-3">
          {products.map(({ productId, title, unitPrice, totalSales }, index) => (
            <li
              key={productId}
              className={cn(
                "flex items-center justify-between gap-3 rounded-[0.25rem] bg-bg-muted px-2.5 py-1.5 text-text-plain",
                TOP_SELLING_HIGHLIGHTS[index]
              )}
            >
              <p className="flex min-w-0 items-baseline gap-1">
                <span
                  title={title}
                  className={cn(
                    "truncate text-base leading-[1.2]",
                    index < TOP_SELLING_HIGHLIGHTS.length && "font-medium"
                  )}
                >
                  {title}
                </span>
                <span className="shrink-0 text-[0.625rem]">
                  {t("price", { price: format.number(unitPrice) })}
                </span>
              </p>

              <p className="shrink-0 text-sm leading-[1.2]">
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
    <ListCard title={t("title")} titleId="top-selling-title">
      {renderContent()}
    </ListCard>
  );
}
