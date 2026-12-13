"use client";

import { useTranslations } from "next-intl";

import { useCategoriesProducts } from "@/shared/lib/apis/dashboard/queries/use-overview-stats";
import { Badge } from "@/shared/ui/badge";
import { ScrollArea } from "@/shared/ui/scroll-area";
import { ListCard } from "./list-card";
import { ListEmpty, ListError, ListLoading } from "./list-states";

export function AllCategoriesCard() {
  // Translation
  const t = useTranslations("overviewStats.allCategories");

  // Query
  const { data: categories, isPending, isError, refetch } = useCategoriesProducts();

  // Functions
  const renderContent = () => {
    if (isPending) return <ListLoading label={t("loading")} />;
    if (isError) return <ListError message={t("error")} onRetry={() => refetch()} />;
    if (categories.length === 0) return <ListEmpty message={t("empty")} />;

    return (
      <ScrollArea className="min-h-0 flex-1">
        <ul className="flex flex-col gap-2.5 pe-3">
          {categories.map(({ id, title, productCount }) => (
            <li
              key={id}
              className="flex items-center justify-between gap-3 border-b border-black/8 pb-2.5 text-text-plain dark:border-white/10"
            >
              <span title={title} className="truncate text-base leading-[1.2]">
                {title}
              </span>

              <Badge
                variant="subtle"
                className="shrink-0 rounded-[0.375rem] bg-bg-muted px-2 py-1 text-sm leading-none font-medium hover:bg-bg-muted"
              >
                {t("products", { count: productCount })}
              </Badge>
            </li>
          ))}
        </ul>
      </ScrollArea>
    );
  };

  return (
    <ListCard title={t("title")} titleId="all-categories-title" gapClassName="gap-4">
      {renderContent()}
    </ListCard>
  );
}
