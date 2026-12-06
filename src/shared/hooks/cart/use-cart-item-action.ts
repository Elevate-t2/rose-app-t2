"use client";

import { useState } from "react";

import { useSession } from "next-auth/react";
import { useTranslations } from "next-intl";

import { useAddToCart } from "@/shared/lib/apis/cart/mutations/use-add-to-cart";
import { useCart } from "@/shared/lib/apis/cart/queries/use-cart";
import { DEFAULT_ADD_QUANTITY } from "@/shared/lib/constants/cart.constant";

interface UseCartItemActionParams {
  productId: string;
  isOutOfStock: boolean;
}

// One cart rule for every "add to cart" control (product card, product details)
export function useCartItemAction({ productId, isOutOfStock }: UseCartItemActionParams) {
  // Translation
  const t = useTranslations("cart");

  // State
  const [isLoginPromptOpen, setIsLoginPromptOpen] = useState(false);

  // Custom hooks
  const { status } = useSession();
  const { data: cart } = useCart();
  const { mutate: addToCart, isPending } = useAddToCart();

  // Variables
  const isInCart = cart?.items.some((item) => item.productId === productId) ?? false;
  const isDisabled = isOutOfStock || isPending || status === "loading";
  const label = isOutOfStock ? t("outOfStock") : isInCart ? t("inCart") : t("add");

  // Functions
  function handleAdd(): void {
    if (status === "unauthenticated") {
      setIsLoginPromptOpen(true);
      return;
    }

    addToCart({ productId, quantity: DEFAULT_ADD_QUANTITY });
  }

  return {
    label,
    isInCart,
    isPending,
    isDisabled,
    isLoginPromptOpen,
    setIsLoginPromptOpen,
    handleAdd,
  };
}
