"use client";

import { useTranslations } from "next-intl";

import { useLowStockProducts } from "@/shared/lib/apis/dashboard/queries/use-overview-stats";
import { LOW_STOCK_DANGER_MAX } from "@/shared/lib/constants/overview-stats.constant";
import { cn } from "@/shared/lib/utils/tailwindcn.utils";
import { ScrollArea } from "@/shared/ui/scroll-area";
import { ListCard } from "./list-card";
import { ListEmpty, ListError, ListLoading } from "./list-states";

export function LowStockCard() {
  // Translation
  const t = useTranslations("overviewStats.lowStock");

  // Query
  const { data: products, isPending, isError, refetch } = useLowStockProducts();

  // Functions
  const renderContent = () => {
    if (isPending) return <ListLoading label={t("loading")} />;
    if (isError) return <ListError message={t("error")} onRetry={() => refetch()} />;
    if (products.length === 0) return <ListEmpty message={t("empty")} />;

    return (
      <ScrollArea className="min-h-0 flex-1">
        <ul className="flex flex-col gap-2.5 pe-3">
          {products.map(({ id, title, stock }) => (
            <li
              key={id}
              className="flex items-center justify-between gap-3 border-b border-black/8 pb-2.5 text-text-plain dark:border-white/10"
            >
              <span title={title} className="truncate text-base leading-[1.2]">
                {title}
              </span>

              <span
                className={cn(
                  "shrink-0 text-sm leading-[1.2]",
                  stock <= LOW_STOCK_DANGER_MAX && "text-text-danger"
                )}
              >
                {t("stock", { count: stock })}
              </span>
            </li>
          ))}
        </ul>
      </ScrollArea>
    );
  };

  return (
    <ListCard title={t("title")} titleId="low-stock-title">
      {renderContent()}
    </ListCard>
  );
}
