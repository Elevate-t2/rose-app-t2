"use client";

import { useMutation, useQueryClient, type UseMutationResult } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { addToCartAction } from "@/shared/lib/actions/cart.action";
import { cartKeys } from "@/shared/lib/apis/cart/cart.keys";
import { CartError, getCartErrorMessage } from "@/shared/lib/errors/cart-error";
import type { AddToCartInput } from "@/shared/lib/schemes/cart.schema";

// Logged-in users only: Server Action → POST /api/cart
export function useAddToCart(): UseMutationResult<void, CartError, AddToCartInput> {
  // Translation
  const t = useTranslations("cart");

  // Hooks
  const queryClient = useQueryClient();

  return useMutation<void, CartError, AddToCartInput>({
    mutationFn: async (input) => {
      const result = await addToCartAction(input);
      if (!result.ok) throw new CartError(result.code);
    },

    onSuccess: () => {
      toast.success(t("added"));
      queryClient.invalidateQueries({ queryKey: cartKeys.all });
    },

    onError: (error) => {
      toast.error(getCartErrorMessage(error, t));
    },
  });
}
