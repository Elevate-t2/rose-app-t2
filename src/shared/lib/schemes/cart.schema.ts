import { z } from "zod";

// Body of POST /api/cart
export const addToCartSchema = z.object({
  productId: z.uuid(),
  quantity: z.number().int().positive(),
});

export type AddToCartInput = z.infer<typeof addToCartSchema>;
