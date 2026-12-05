"use client";



import { getCategories } from "@/shared/lib/apis/product-filter/categories/categories.service";
import { useInfiniteQuery } from "@tanstack/react-query";


export function useCategories(search?: string) {
  return useInfiniteQuery({
    queryKey: ["categories", search],
    queryFn: ({ pageParam }) =>
      getCategories({
        page: pageParam,
        limit: 20,
        search,
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const metadata = lastPage.payload?.metadata;

      if (!metadata) return undefined;

      return metadata.page < metadata.totalPages ? metadata.page + 1 : undefined;
    },
  });
}