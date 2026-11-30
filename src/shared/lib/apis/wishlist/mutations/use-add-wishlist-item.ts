"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { addWishlistAction } from "@/shared/lib/actions/wishlist/add-wishlist.action";
import { wishlistKeys } from "../wishlist.keys";

export function useAddWishlistItem() {
  const queryClient = useQueryClient();
  const t = useTranslations("wishlist");

  return useMutation({
    mutationFn: async (productId: string) => {
      const result = await addWishlistAction(productId);
      if (!result.success) {
        throw new Error(result.error);
      }
      return result.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: wishlistKeys.all });
      toast.success(t("addedToWishlist"));
    },
    onError: () => {
      toast.error(t("addError"));
    },
  });
}
