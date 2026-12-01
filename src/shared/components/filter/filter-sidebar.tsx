"use client";

import { RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";

import { CategoryFilter } from "./category-filter";
import { OccasionFilter } from "./occasion-filter";
import { RatingFilter } from "./rating-filter";
import { PriceFilter } from "./price-filter";

import { Button } from "@/shared/ui/button";
import {
  DEFAULT_MAX_PRICE,
  DEFAULT_MIN_PRICE,
  type ProductFilters,
} from "@/shared/lib/types/product-filter/product-filter";
import { PriceRange } from "@/shared/lib/types/product-filter/categories";

type FiltersSidebarProps = {
  filters: ProductFilters;
  resetKey?: number;
  onCategoryChange: (value: string | null) => void;
  onOccasionChange: (value: string | null) => void;
  onRatingChange: (value: number | null) => void;
  onPriceChange: (range: PriceRange) => void;
  onResetAll: () => void;
};

export function FiltersSidebar({
  filters,
  resetKey,
  onCategoryChange,
  onOccasionChange,
  onRatingChange,
  onPriceChange,
  onResetAll,
}: FiltersSidebarProps) {
  const t = useTranslations("filters");

  const hasActiveFilters =
    filters.categoryId !== null ||
    filters.occasionId !== null ||
    filters.rating !== null ||
    filters.minPrice !== DEFAULT_MIN_PRICE ||
    filters.maxPrice !== DEFAULT_MAX_PRICE;

  return (
    <aside className="w-full space-y-4">
      <CategoryFilter value={filters.categoryId} onChange={onCategoryChange} />

      <OccasionFilter value={filters.occasionId} onChange={onOccasionChange} />

      <RatingFilter value={filters.rating} onChange={onRatingChange} />

      <PriceFilter
        key={resetKey}
        minPrice={filters.minPrice}
        maxPrice={filters.maxPrice}
        onPriceChange={onPriceChange}
      />

      <Button
        variant="ghost"
        onClick={onResetAll}
        disabled={!hasActiveFilters}
        className="h-12 w-full bg-bg-soft text-base text-text-primary hover:bg-bg-default"
      >
        <RotateCcw />
        {t("resetAll")}
      </Button>
    </aside>
  );
}