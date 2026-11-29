"use client";

import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";

import { getWishlistAction } from "@/shared/lib/actions/wishlist/get-wishlist.action";
import type { WishlistItem } from "@/shared/lib/types/wishlist/wishlist";
import { wishlistKeys } from "../wishlist.keys";

export function useGetWishlist(initialData?: WishlistItem[]) {
  const { status } = useSession();

  return useQuery({
    queryKey: wishlistKeys.list(),
    queryFn: async () => {
      const result = await getWishlistAction();
      if (!result.success) throw new Error(result.error);
      return result.data;
    },
    enabled: status === "authenticated",
    initialData,
  });
}
