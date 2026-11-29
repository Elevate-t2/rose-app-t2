"use client";

import { Heart } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { useWishlist } from "@/shared/lib/apis/wishlist/use-wishlist";

export function WishlistButton() {
  const t = useTranslations("header");
  const { items } = useWishlist();
  const count = items.length;

  return (
    <Link
      href="/wishlist"
      aria-label={t("wishlist")}
      className="relative flex h-10 w-6 items-center justify-center group"
    >
      <Heart className="h-6 w-6 group-hover:text-primary" />
      {count > 0 && (
        <span className="absolute -top-1 -end-1 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">
          {count > 9 ? "9+" : count}
        </span>
      )}
    </Link>
  );
}
