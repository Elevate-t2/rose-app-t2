"use client";

import { useTranslations } from "next-intl";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState, type ChangeEvent } from "react";

import { useDebouncedCallback } from "@/shared/hooks/use-debounced-callback";
import {
  PRODUCTS_SEARCH_DEBOUNCE_MS,
  PRODUCTS_SEARCH_MAX_LENGTH,
  PRODUCTS_SEARCH_PARAM,
} from "@/shared/lib/constants/dashboard-products.constant";
import { Input } from "@/shared/ui/input";

export function ProductsSearch() {
  // Translation
  const t = useTranslations("dashboard.products");

  // Navigation
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // State
  const [searchText, setSearchText] = useState(searchParams.get(PRODUCTS_SEARCH_PARAM) ?? "");

  // Custom hooks
  const updateSearchParam = useDebouncedCallback((search: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (search) params.set(PRODUCTS_SEARCH_PARAM, search);
    else params.delete(PRODUCTS_SEARCH_PARAM);

    // A new search starts again from the first page.
    params.delete("page");

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }, PRODUCTS_SEARCH_DEBOUNCE_MS);

  // Functions
  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchText(event.target.value);
    updateSearchParam(event.target.value.trim());
  };

  return (
    <div role="search">
      <Input
        type="search"
        value={searchText}
        onChange={handleSearchChange}
        placeholder={t("searchPlaceholder")}
        aria-label={t("searchLabel")}
        maxLength={PRODUCTS_SEARCH_MAX_LENGTH}
        className="h-12.5 rounded-[10px]"
      />
    </div>
  );
}
