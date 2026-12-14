"use client";

import { useQuery } from "@tanstack/react-query";

import { getOccasions } from "@/shared/lib/apis/product-filter/occasions/ossasion.service";
import { OCCASIONS_FILTER_LIMIT } from "@/shared/lib/constants/products.constant";

// The filter shows every occasion, so one request with a high limit is enough.
export function useOccasions(search?: string) {
  return useQuery({
    queryKey: ["occasions", search],
    queryFn: () => getOccasions({ limit: OCCASIONS_FILTER_LIMIT, search }),
    select: (response) => response.payload?.data ?? [],
  });
}
