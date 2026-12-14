"use client";

import { Loader2, ShoppingCart } from "lucide-react";

import { useCartItemAction } from "@/shared/hooks/cart/use-cart-item-action";
import { cn } from "@/shared/lib/utils/tailwindcn.utils";
import { Button } from "@/shared/ui/button";

import { LoginPromptDialog } from "./login-prompt-dialog";

interface AddToCartCtaProps {
  productId: string;
  isOutOfStock: boolean;
  className?: string;
}

// Full-width "Add to cart" button for the product details page
export function AddToCartCta({ productId, isOutOfStock, className }: AddToCartCtaProps) {
  // Custom hooks
  const { label, isPending, isDisabled, isLoginPromptOpen, setIsLoginPromptOpen, handleAdd } =
    useCartItemAction({ productId, isOutOfStock });

  return (
    <>
      <Button
        type="button"
        variant="primary"
        disabled={isDisabled}
        aria-busy={isPending}
        onClick={handleAdd}
        className={cn("h-14 flex-1 rounded-xl", className)}
      >
        {isPending ? (
          <Loader2 className="animate-spin" aria-hidden="true" />
        ) : (
          <ShoppingCart aria-hidden="true" />
        )}
        {label}
      </Button>

      <LoginPromptDialog isOpen={isLoginPromptOpen} onOpenChange={setIsLoginPromptOpen} />
    </>
  );
}
