import type { WishlistItem, WishlistProduct } from "@/shared/lib/types/wishlist/wishlist";

const GUEST_WISHLIST_KEY = "rose-app-guest-wishlist";
const GUEST_WISHLIST_EVENT = "rose-guest-wishlist-updated";
const EMPTY_WISHLIST: WishlistItem[] = [];

let cachedRaw: string | null = null;
let cachedSnapshot: WishlistItem[] = EMPTY_WISHLIST;

export function getGuestWishlistSnapshot(): WishlistItem[] {
  if (typeof window === "undefined") {
    return EMPTY_WISHLIST;
  }

  try {
    const raw = window.localStorage.getItem(GUEST_WISHLIST_KEY);
    if (raw === cachedRaw) {
      return cachedSnapshot;
    }

    cachedRaw = raw;
    if (!raw) {
      cachedSnapshot = EMPTY_WISHLIST;
      return cachedSnapshot;
    }

    const parsed: unknown = JSON.parse(raw);
    cachedSnapshot = Array.isArray(parsed) ? (parsed as WishlistItem[]) : EMPTY_WISHLIST;
    return cachedSnapshot;
  } catch {
    return EMPTY_WISHLIST;
  }
}

export function getGuestWishlistServerSnapshot(): WishlistItem[] {
  return EMPTY_WISHLIST;
}

function saveGuestWishlist(items: WishlistItem[]): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    const serialized = JSON.stringify(items);
    cachedRaw = serialized;
    cachedSnapshot = items;
    window.localStorage.setItem(GUEST_WISHLIST_KEY, serialized);
    window.dispatchEvent(new Event(GUEST_WISHLIST_EVENT));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function addGuestWishlistItem(product: WishlistProduct): WishlistItem[] {
  const current = getGuestWishlistSnapshot();
  if (current.some((item) => item.productId === product.id)) {
    return current;
  }

  const next: WishlistItem[] = [
    {
      id: product.id,
      productId: product.id,
      createdAt: new Date().toISOString(),
      product,
    },
    ...current,
  ];
  saveGuestWishlist(next);
  return next;
}

export function removeGuestWishlistItem(idOrProductId: string): WishlistItem[] {
  const current = getGuestWishlistSnapshot();
  const next = current.filter(
    (item) => item.id !== idOrProductId && item.productId !== idOrProductId
  );
  saveGuestWishlist(next);
  return next;
}

export function clearGuestWishlist(): void {
  saveGuestWishlist(EMPTY_WISHLIST);
}

export function subscribeGuestWishlist(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === GUEST_WISHLIST_KEY) {
      callback();
    }
  };

  window.addEventListener("storage", handleStorage);
  window.addEventListener(GUEST_WISHLIST_EVENT, callback);

  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(GUEST_WISHLIST_EVENT, callback);
  };
}
