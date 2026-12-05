"use client";



import { getOccasions } from "@/shared/lib/apis/product-filter/occasions/ossasion.service";
import { useInfiniteQuery } from "@tanstack/react-query";


export function useOccasions(search?: string) {
  return useInfiniteQuery({
    queryKey: ["occasions", search],
    queryFn: ({ pageParam }) =>
      getOccasions({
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