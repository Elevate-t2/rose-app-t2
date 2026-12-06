"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { clearWishlistAction } from "@/shared/lib/actions/wishlist/clear-wishlist.action";
import { wishlistKeys } from "../wishlist.keys";

export function useClearWishlist() {
  const queryClient = useQueryClient();
  const t = useTranslations("wishlist");

  return useMutation({
    mutationFn: async () => {
      const result = await clearWishlistAction();
      if (!result.success) {
        throw new Error(result.error);
      }
      return result.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: wishlistKeys.all });
      toast.success(t("clearedSuccess"));
    },
    onError: () => {
      toast.error(t("clearError"));
    },
  });
}
