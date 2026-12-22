"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { deleteProductAction } from "@/shared/lib/actions/dashboard/delete-product.action";
import { dashboardProductsKeys } from "../products.keys";

export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (productId: string) => {
      const result = await deleteProductAction(productId);
      if (!result.success) throw new Error(result.error);
    },
    // Returning the promise keeps the dialog in its deleting state until the list is fresh.
    onSuccess: () => queryClient.invalidateQueries({ queryKey: dashboardProductsKeys.all }),
  });
}
