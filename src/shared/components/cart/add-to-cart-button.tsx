"use client";

import { useState } from "react";

import { Loader2, ShoppingCart } from "lucide-react";
import { useSession } from "next-auth/react";
import { useTranslations } from "next-intl";

import { DEFAULT_ADD_QUANTITY } from "@/shared/lib/constants/cart.constant";
import { useAddToCart } from "@/shared/lib/apis/cart/mutations/use-add-to-cart";
import { useCart } from "@/shared/lib/apis/cart/queries/use-cart";
import { cn } from "@/shared/lib/utils/tailwindcn.utils";

import { LoginPromptDialog } from "./login-prompt-dialog";

interface AddToCartButtonProps {
  productId: string;
  isOutOfStock: boolean;
  className?: string;
}

export function AddToCartButton({ productId, isOutOfStock, className }: AddToCartButtonProps) {
  // Translation
  const t = useTranslations("cart");

  // State
  const [isLoginPromptOpen, setIsLoginPromptOpen] = useState(false);

  // Hooks
  const { status } = useSession();

  // Queries
  const { data: cart } = useCart();

  // Mutation
  const { mutate, isPending } = useAddToCart();

  // Variables
  const isInCart = cart?.items.some((item) => item.productId === productId) ?? false;
  const isDisabled = isOutOfStock || isPending || status === "loading";
  const label = isOutOfStock ? t("outOfStock") : isInCart ? t("inCart") : t("add");

  // Functions
  function handleClick(): void {
    if (status === "unauthenticated") {
      setIsLoginPromptOpen(true);
      return;
    }

    mutate({ productId, quantity: DEFAULT_ADD_QUANTITY });
  }

  return (
    <>
      <button
        type="button"
        aria-label={label}
        title={label}
        aria-busy={isPending}
        disabled={isDisabled}
        onClick={handleClick}
        className={cn(
          // Base
          "grid size-10 shrink-0 cursor-pointer place-items-center rounded-full shadow-sm",
          "transition-[transform,box-shadow,opacity,background-color] duration-200 ease-out",
          "hover:scale-105 hover:shadow-md active:scale-95",
          "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-bg-primary-saturated/30",
          // In cart (from real cart data): light maroon, readable in both themes
          isInCart
            ? "bg-bg-primary-fixed-fade text-text-primary-fixed ring-1 ring-bg-primary-fixed"
            : "bg-bg-primary-fixed text-text-inverse",
          // Disabled (out of stock): clearly inactive
          "disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none disabled:hover:scale-100 disabled:active:scale-100",
          isPending && "disabled:cursor-wait disabled:opacity-80",
          className
        )}
      >
        {isPending ? (
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          <ShoppingCart className="size-4" aria-hidden="true" />
        )}
      </button>

      <LoginPromptDialog isOpen={isLoginPromptOpen} onOpenChange={setIsLoginPromptOpen} />
    </>
  );
}
