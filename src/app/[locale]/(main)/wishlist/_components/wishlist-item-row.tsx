"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { LoaderCircle, ShoppingCart, Star, Trash2 } from "lucide-react";

import { LOGO } from "@/../public/assets";
import { LoginPromptDialog } from "@/shared/components/cart/login-prompt-dialog";
import { useCartItemAction } from "@/shared/hooks/cart/use-cart-item-action";
import { Button } from "@/shared/ui/button";
import { cn } from "@/shared/lib/utils/tailwindcn.utils";
import { getProductPricing } from "@/shared/lib/utils/product";
import type { WishlistItem } from "@/shared/lib/types/wishlist/wishlist";

interface WishlistItemRowProps {
  item: WishlistItem;
  isRemoving: boolean;
  onRemove: (id: string) => void;
  onExploreSimilar: () => void;
}

const formatPrice = (value: number) => value.toFixed(2);

export function WishlistItemRow({
  item,
  isRemoving,
  onRemove,
  onExploreSimilar,
}: WishlistItemRowProps) {
  // Translation
  const t = useTranslations("wishlist");

  // Variables
  const { product } = item;
  const isInStock = product.stock > 0;

  // Same cart rule as the product card and details page
  const {
    label: cartLabel,
    isInCart,
    isPending: isAddingToCart,
    isDisabled: isCartDisabled,
    isLoginPromptOpen,
    setIsLoginPromptOpen,
    handleAdd,
  } = useCartItemAction({ productId: product.id, isOutOfStock: !isInStock });

  const pricing = getProductPricing(product);

  // One decimal, e.g. 3.666… → 3.7, 4.0 → 4
  const rating = Number((product.rating ?? 0).toFixed(1));
  const ratingsCount = product.ratings ?? 0;

  return (
    <li className="flex flex-wrap items-stretch justify-between gap-4 py-5 sm:flex-nowrap sm:gap-6">
      <div className="relative h-[140px] w-[117px] shrink-0 overflow-hidden rounded-xl bg-bg-soft">
        <Image
          src={product.cover || LOGO}
          alt={product.title}
          fill
          sizes="117px"
          className={cn(
            "object-cover transition-opacity",
            isInStock ? "opacity-100" : "opacity-60"
          )}
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
        <div className="space-y-1">
          <span
            className={cn(
              "block text-xs font-medium",
              isInStock ? "text-text-success" : "text-text-danger"
            )}
          >
            {isInStock ? t("inStock") : t("outOfStock")}
          </span>

          <h2 className="truncate text-base font-bold text-text-plain sm:text-lg">
            {product.title}
          </h2>

          <div className="flex items-center gap-2 pt-0.5">
            <span className="inline-flex items-center gap-1 rounded bg-bg-warning px-1.5 py-0.5 text-xs font-bold leading-none text-black">
              <Star className="size-3 fill-black text-black" />
              <span>{rating}/5</span>
            </span>
            <span className="text-xs text-text-info">
              ({t("ratings", { count: ratingsCount })})
            </span>
          </div>
        </div>

        <div className="flex items-baseline gap-1.5 pt-2">
          <span className="text-lg font-bold leading-none text-text-plain sm:text-xl">
            {formatPrice(pricing.current)}
          </span>
          <span className="text-xs font-semibold text-text-plain">{t("currency")}</span>
          {pricing.hasDiscount && (
            <span className="text-xs text-text-muted line-through sm:text-sm ms-1">
              {formatPrice(pricing.original)} {t("currency")}
            </span>
          )}
        </div>
      </div>

      <div className="flex w-full shrink-0 flex-row-reverse items-center justify-between py-0.5 sm:w-auto sm:flex-col sm:items-end">
        <button
          type="button"
          aria-label={t("remove")}
          disabled={isRemoving}
          onClick={() => onRemove(item.id)}
          className="flex size-9 cursor-pointer items-center justify-center rounded-lg bg-bg-danger-fade text-text-danger transition-colors hover:bg-bg-danger-faint disabled:opacity-50"
        >
          {isRemoving ? (
            <LoaderCircle className="size-4 animate-spin" />
          ) : (
            <Trash2 className="size-4.5" />
          )}
        </button>

        {isInStock ? (
          <Button
            variant="primary"
            size="sm"
            disabled={isCartDisabled}
            aria-busy={isAddingToCart}
            onClick={handleAdd}
            className="flex h-9 cursor-pointer items-center gap-2 rounded-lg bg-bg-primary px-4 text-xs font-medium text-text-inverse shadow-none disabled:opacity-60 sm:text-sm"
          >
            {isAddingToCart ? (
              <LoaderCircle className="size-4 animate-spin" />
            ) : (
              <ShoppingCart className="size-4" />
            )}
            {isInCart ? cartLabel : t("addToCart")}
          </Button>
        ) : (
          <Button
            variant="secondary"
            size="sm"
            className="h-9 cursor-pointer rounded-lg bg-bg-primary-fade px-4 text-xs font-medium text-text-primary shadow-none hover:bg-bg-primary-faint dark:text-text-plain sm:text-sm"
            onClick={onExploreSimilar}
          >
            {t("exploreSimilar")}
          </Button>
        )}
      </div>

      <LoginPromptDialog isOpen={isLoginPromptOpen} onOpenChange={setIsLoginPromptOpen} />
    </li>
  );
}
