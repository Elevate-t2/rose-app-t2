"use client";

import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { useSession } from "next-auth/react";

import { getCart } from "@/shared/lib/apis/cart/cart.api";
import { cartKeys } from "@/shared/lib/apis/cart/cart.keys";
import type { CartResponse } from "@/shared/lib/types/cart";

// The cart exists only for logged-in users
export function useCart(): UseQueryResult<CartResponse> {
  const { status } = useSession();

  return useQuery({
    queryKey: cartKeys.all,
    queryFn: getCart,
    enabled: status === "authenticated",
    staleTime: 30 * 1000,
  });
}
