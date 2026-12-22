"use server";

import { z } from "zod";

// TODO: import from "@/shared/lib/server/authorized-fetch" once the shared copy is merged into the sprint branch.
import { authorizedFetch } from "@/app/[locale]/account/lib/server/authorized-fetch";
import { PRODUCTS_ENDPOINTS } from "@/shared/lib/apis/dashboard/products.endpoint";

const productIdSchema = z.string().trim().min(1);

export async function deleteProductAction(
  productId: string
): Promise<{ success: true } | { success: false; error: string }> {
  const parsedId = productIdSchema.safeParse(productId);
  if (!parsedId.success) {
    return { success: false, error: "badRequest" };
  }

  const result = await authorizedFetch<undefined>(PRODUCTS_ENDPOINTS.DELETE(parsedId.data), {
    method: "DELETE",
  });

  if (!result.ok) {
    return { success: false, error: result.code };
  }

  return { success: true };
}
