"use client";

import { useTranslations } from "next-intl";

import { OverviewListSkeleton } from "@/shared/components/skeletons/dashboard/overview-list.skeleton";
import { useCategoriesProducts } from "@/shared/lib/apis/dashboard/queries/use-overview-stats";
import { cn } from "@/shared/lib/utils/tailwindcn.utils";
import { Badge } from "@/shared/ui/badge";
import { ScrollArea } from "@/shared/ui/scroll-area";
import { ListCard } from "./list-card";
import { ListEmpty, ListError } from "./list-states";

export function AllCategoriesCard({ className }: { className?: string }) {
  // Translation
  const t = useTranslations("overviewStats.allCategories");

  // Query
  const { data: categories, isPending, isError, refetch } = useCategoriesProducts();

  // Functions
  const renderContent = () => {
    if (isPending) return <OverviewListSkeleton label={t("loading")} />;
    if (isError) return <ListError message={t("error")} onRetry={() => refetch()} />;
    if (categories.length === 0) return <ListEmpty message={t("empty")} />;

    return (
      <ScrollArea className="min-h-0 flex-1">
        <ul className="flex flex-col gap-2.5 pe-3">
          {categories.map(({ id, title, productCount }) => (
            <li
              key={id}
              className="flex items-center justify-between gap-3 border-b border-border-muted pb-2.5 text-text-plain"
            >
              <span title={title} className="truncate text-base leading-compact">
                {title}
              </span>

              <Badge
                variant="subtle"
                className="shrink-0 rounded-chip bg-bg-muted px-2 py-1 text-sm leading-none font-medium hover:bg-bg-muted"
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
    <ListCard title={t("title")} titleId="all-categories-title" className={cn("gap-4", className)}>
      {renderContent()}
    </ListCard>
  );
}
