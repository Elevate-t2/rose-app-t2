"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getCategories } from "../actions";

export const CATEGORIES_QUERY_KEY = ["categories"] as const;
export const CATEGORIES_PER_PAGE = 10;

export function useCategories({ page, search }: { page: number; search: string }) {
  return useQuery({
    queryKey: [...CATEGORIES_QUERY_KEY, { page, search }],
    queryFn: () => getCategories({ page, limit: CATEGORIES_PER_PAGE, search }),
    placeholderData: keepPreviousData,
  });
}