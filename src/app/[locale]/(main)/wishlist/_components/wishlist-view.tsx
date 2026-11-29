"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowLeft, BrushCleaning, FolderHeart } from "lucide-react";

import { useRouter } from "@/i18n/navigation";
import { Button } from "@/shared/ui/button";
import { useWishlist } from "@/shared/lib/apis/wishlist/use-wishlist";
import type { WishlistItem } from "@/shared/lib/types/wishlist/wishlist";
import { ClearWishlistDialog } from "./clear-wishlist-dialog";
import { WishlistItemRow } from "./wishlist-item-row";
import {
  WishlistEmptyState,
  WishlistErrorState,
  WishlistGuestState,
  WishlistLoadingSkeleton,
} from "./wishlist-states";

interface WishlistViewProps {
  initialItems?: WishlistItem[];
  initialIsAuthenticated: boolean;
}

export function WishlistView({
  initialItems,
  initialIsAuthenticated,
}: WishlistViewProps) {
  // Translation
  const t = useTranslations("wishlist");

  // Navigation
  const router = useRouter();

  // State
  const [confirmOpen, setConfirmOpen] = useState(false);

  // Query & Mutation
  const {
    items,
    isLoading,
    isError,
    isGuest,
    isClearing,
    isRemoving,
    refetch,
    removeItem,
    clearAll,
  } = useWishlist({
    initialItems,
    initialIsAuthenticated,
  });

  // Variables
  const showList = !isLoading && !isError && items.length > 0;
  const showEmpty = !isLoading && !isError && !isGuest && items.length === 0;
  const showGuestLogin =
    !isLoading && !isError && isGuest && items.length === 0;
  const showCount = !isLoading && !isError && (!isGuest || items.length > 0);

  // Functions
  const goToProducts = () => router.push("/product");
  const goToLogin = () => router.push("/login");
  const handleClear = () => clearAll(() => setConfirmOpen(false));

  return (
    <main className="container mx-auto max-w-7xl px-4 py-8 md:py-12">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-6">
        <div className="flex items-center gap-3">
          <FolderHeart
            className="size-9 text-text-plain sm:size-11"
            strokeWidth={1.5}
          />
          <h1 className="text-3xl font-bold tracking-tight text-text-plain sm:text-4xl lg:text-[48px] lg:leading-tight">
            {t("title")}
          </h1>
          {showCount && (
            <span className="text-sm font-normal text-text-soft">
              {t("itemsCount", { count: items.length })}
            </span>
          )}
        </div>

        {showList && (
          <Button
            variant="destructive"
            className="flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-bg-danger px-4 text-sm font-medium text-text-inverse shadow-none hover:bg-bg-danger-saturated"
            onClick={() => setConfirmOpen(true)}
          >
            <BrushCleaning className="size-4" />
            {t("clear")}
          </Button>
        )}
      </div>

      {showList && isGuest && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-soft bg-bg-muted px-4 py-3">
          <p className="text-sm text-text-soft">{t("guestNotice")}</p>
          <Button
            variant="primary"
            size="sm"
            className="rounded-lg bg-bg-primary text-text-inverse hover:bg-bg-primary-saturated"
            onClick={goToLogin}
          >
            {t("loginCta")}
          </Button>
        </div>
      )}

      {isLoading && <WishlistLoadingSkeleton />}

      {showGuestLogin && (
        <WishlistGuestState
          onLogin={goToLogin}
          onContinueShopping={goToProducts}
        />
      )}

      {isError && <WishlistErrorState onRetry={() => refetch()} />}

      {showEmpty && (
        <WishlistEmptyState onContinueShopping={goToProducts} />
      )}

      {showList && (
        <>
          <ul className="divide-y divide-border-subtle/80 border-b border-border-subtle">
            {items.map((item) => (
              <WishlistItemRow
                key={item.id}
                item={item}
                isRemoving={isRemoving(item.id)}
                onRemove={removeItem}
                onExploreSimilar={goToProducts}
              />
            ))}
          </ul>

          <div className="mt-8 flex justify-start">
            <Button
              variant="primary"
              className="flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-bg-primary px-5 text-sm font-medium text-text-inverse shadow-none hover:bg-bg-primary-saturated"
              onClick={goToProducts}
            >
              <ArrowLeft className="size-4 rtl:rotate-180" />
              {t("continueShopping")}
            </Button>
          </div>
        </>
      )}

      <ClearWishlistDialog
        open={confirmOpen}
        isClearing={isClearing}
        onOpenChange={setConfirmOpen}
        onConfirm={handleClear}
      />
    </main>
  );
}
