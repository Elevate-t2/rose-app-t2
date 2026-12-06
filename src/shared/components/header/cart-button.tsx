"use client";

import { ShoppingCart } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { useCart } from "@/shared/lib/apis/cart/queries/use-cart";

export function CartButton() {
  // Translation
  const t = useTranslations("header");

  // Queries
  const { data: cart } = useCart();

  // Variables
  const itemsCount = cart?.items.length ?? 0;

  return (
    <Link href="/cart" aria-label={t("cart")} className="relative">
      <ShoppingCart className="h-6 w-6" />

      {/* Number of unique products in the cart */}
      {itemsCount > 0 && (
        <span className="absolute -end-2 -top-2 grid min-w-5 place-items-center rounded-full bg-bg-primary-fixed px-1 text-xs leading-5 font-semibold text-text-on-primary-fixed">
          {itemsCount}
        </span>
      )}
    </Link>
  );
}
