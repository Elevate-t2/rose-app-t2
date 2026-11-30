"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { removeWishlistAction } from "@/shared/lib/actions/wishlist/remove-wishlist.action";
import { wishlistKeys } from "../wishlist.keys";

export function useRemoveWishlistItem() {
  const queryClient = useQueryClient();
  const t = useTranslations("wishlist");

  return useMutation({
    mutationFn: async (id: string) => {
      const result = await removeWishlistAction(id);
      if (!result.success) {
        throw new Error(result.error);
      }
      return result.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: wishlistKeys.all });
      toast.success(t("removedFromWishlist"));
    },
    onError: () => {
      toast.error(t("removeError"));
    },
  });
}
