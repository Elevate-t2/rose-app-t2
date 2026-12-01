"use client";

import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { addWishlistAction } from "@/shared/lib/actions/wishlist/add-wishlist.action";
import type {
  WishlistItem,
  WishlistProduct,
} from "@/shared/lib/types/wishlist/wishlist";
import {
  addGuestWishlistItem,
  clearGuestWishlist,
  getGuestWishlistServerSnapshot,
  getGuestWishlistSnapshot,
  removeGuestWishlistItem,
  subscribeGuestWishlist,
} from "./guest-wishlist";
import { useAddWishlistItem } from "./mutations/use-add-wishlist-item";
import { useClearWishlist } from "./mutations/use-clear-wishlist";
import { useRemoveWishlistItem } from "./mutations/use-remove-wishlist-item";
import { useGetWishlist } from "./queries/use-get-wishlist";
import { wishlistKeys } from "./wishlist.keys";

let isSyncingGuestWishlist = false;

interface UseWishlistOptions {
  initialItems?: WishlistItem[];
  initialIsAuthenticated?: boolean;
}

export function useWishlist(options?: UseWishlistOptions) {
  const t = useTranslations("wishlist");
  const queryClient = useQueryClient();
  const { status } = useSession();
  const [removingIds, setRemovingIds] = useState<Record<string, boolean>>({});
  const [togglingIds, setTogglingIds] = useState<Record<string, boolean>>({});

  const isSessionLoading =
    status === "loading" && options?.initialIsAuthenticated === undefined;
  const isAuthenticated =
    status === "authenticated" ||
    (status === "loading" && Boolean(options?.initialIsAuthenticated));
  const isGuest =
    status === "unauthenticated" ||
    (status === "loading" && options?.initialIsAuthenticated === false);

  const query = useGetWishlist(
    options?.initialIsAuthenticated ? options.initialItems : undefined
  );
  const addMutation = useAddWishlistItem();
  const removeMutation = useRemoveWishlistItem();
  const clearMutation = useClearWishlist();

  const guestItems = useSyncExternalStore(
    subscribeGuestWishlist,
    getGuestWishlistSnapshot,
    getGuestWishlistServerSnapshot
  );

  // Merge guest wishlist items into the authenticated user's account on login
  useEffect(() => {
    if (
      status !== "authenticated" ||
      !query.isSuccess ||
      guestItems.length === 0 ||
      isSyncingGuestWishlist
    ) {
      return;
    }

    isSyncingGuestWishlist = true;
    const serverProductIds = new Set(query.data.map((item) => item.productId));
    const missingItems = guestItems.filter(
      (item) => !serverProductIds.has(item.productId)
    );

    Promise.allSettled(
      missingItems.map((item) => addWishlistAction(item.productId))
    )
      .then((results) => {
        const allSucceeded = results.every(
          (res) => res.status === "fulfilled" && res.value.success
        );
        if (allSucceeded) {
          clearGuestWishlist();
        }
        return queryClient.invalidateQueries({ queryKey: wishlistKeys.all });
      })
      .finally(() => {
        isSyncingGuestWishlist = false;
      });
  }, [guestItems, query.data, query.isSuccess, queryClient, status]);

  const items = useMemo(
    () => (isAuthenticated ? (query.data ?? []) : isGuest ? guestItems : []),
    [guestItems, isAuthenticated, isGuest, query.data]
  );
  const isLoading = isSessionLoading || (isAuthenticated && query.isLoading);
  const isError = isAuthenticated && query.isError;

  const setPendingId = useCallback(
    (
      setter: React.Dispatch<React.SetStateAction<Record<string, boolean>>>,
      id: string,
      pending: boolean
    ) => {
      setter((prev) => {
        if (pending) {
          return { ...prev, [id]: true };
        }
        const next = { ...prev };
        delete next[id];
        return next;
      });
    },
    []
  );

  const isInWishlist = useCallback(
    (productId: string) => items.some((item) => item.productId === productId),
    [items]
  );

  const isRemoving = useCallback((id: string) => Boolean(removingIds[id]), [removingIds]);
  const isToggling = useCallback(
    (productId: string) => Boolean(togglingIds[productId]),
    [togglingIds]
  );

  const removeItem = useCallback(
    (id: string) => {
      if (isSessionLoading) return;

      if (isGuest) {
        removeGuestWishlistItem(id);
        toast.success(t("removedFromWishlist"));
        return;
      }

      setPendingId(setRemovingIds, id, true);
      removeMutation.mutate(id, {
        onSettled: () => setPendingId(setRemovingIds, id, false),
      });
    },
    [isGuest, isSessionLoading, removeMutation, setPendingId, t]
  );

  const toggleWishlist = useCallback(
    (product: WishlistProduct) => {
      if (isSessionLoading) return;

      if (isGuest) {
        const exists = guestItems.some((item) => item.productId === product.id);
        if (exists) {
          removeGuestWishlistItem(product.id);
          toast.success(t("removedFromWishlist"));
        } else {
          addGuestWishlistItem(product);
          toast.success(t("addedToWishlist"));
        }
        return;
      }

      const existing = items.find((item) => item.productId === product.id);
      setPendingId(setTogglingIds, product.id, true);

      if (existing) {
        removeMutation.mutate(existing.id, {
          onSettled: () => setPendingId(setTogglingIds, product.id, false),
        });
      } else {
        addMutation.mutate(product.id, {
          onSettled: () => setPendingId(setTogglingIds, product.id, false),
        });
      }
    },
    [
      addMutation,
      guestItems,
      isGuest,
      isSessionLoading,
      items,
      removeMutation,
      setPendingId,
      t,
    ]
  );

  const clearAll = useCallback(
    (onSuccess?: () => void) => {
      if (isSessionLoading) return;

      if (isGuest) {
        clearGuestWishlist();
        toast.success(t("clearedSuccess"));
        onSuccess?.();
        return;
      }

      clearMutation.mutate(undefined, {
        onSuccess: () => onSuccess?.(),
      });
    },
    [clearMutation, isGuest, isSessionLoading, t]
  );

  return {
    items,
    isLoading,
    isError,
    isGuest,
    isAuthenticated,
    isClearing: clearMutation.isPending,
    isInWishlist,
    isRemoving,
    isToggling,
    refetch: query.refetch,
    removeItem,
    toggleWishlist,
    clearAll,
  };
}
