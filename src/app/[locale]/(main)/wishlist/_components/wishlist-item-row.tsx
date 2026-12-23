"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { LoaderCircle, ShoppingCart, Star, Trash2 } from "lucide-react";

import { LOGO } from "@/../public/assets";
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
  const t = useTranslations("wishlist");

  const { product } = item;
  const inStock = product.stock > 0;
  const pricing = getProductPricing(product);
  const rating = product.rating ?? 0;
  const ratingsCount = product.ratings ?? 0;

  return (
    <li className="flex items-stretch justify-between gap-4 py-5 sm:gap-6">
      <div className="relative h-[140px] w-[117px] shrink-0 overflow-hidden rounded-xl bg-bg-soft">
        <Image
          src={product.cover || LOGO}
          alt={product.title}
          fill
          sizes="117px"
          className={cn(
            "object-cover transition-opacity",
            inStock ? "opacity-100" : "opacity-60"
          )}
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
        <div className="space-y-1">
          <span
            className={cn(
              "block text-xs font-medium",
              inStock ? "text-text-success" : "text-text-danger"
            )}
          >
            {inStock ? t("inStock") : t("outOfStock")}
          </span>

          <h2 className="truncate text-base font-bold text-text-plain sm:text-lg">
            {product.title}
          </h2>

          <div className="flex items-center gap-2 pt-0.5">
            <span className="inline-flex items-center gap-1 rounded bg-bg-warning px-1.5 py-0.5 text-xs font-bold leading-none text-text-on-elevated">
              <Star className="size-3 fill-text-on-elevated text-text-on-elevated" />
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
          <span className="text-xs font-semibold text-text-plain">
            {t("currency")}
          </span>
          {pricing.hasDiscount && (
            <span className="text-xs text-text-muted line-through sm:text-sm ltr:ml-1 rtl:mr-1">
              {formatPrice(pricing.original)} {t("currency")}
            </span>
          )}
        </div>
      </div>

      <div className="flex shrink-0 flex-col items-end justify-between py-0.5">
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

        {inStock ? (
          <Button
            variant="primary"
            size="sm"
            disabled
            className="flex h-9 items-center gap-2 rounded-lg bg-bg-primary px-4 text-xs font-medium text-text-inverse opacity-60 shadow-none sm:text-sm"
          >
            <ShoppingCart className="size-4" />
            {t("addToCart")}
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
    </li>
  );
}
