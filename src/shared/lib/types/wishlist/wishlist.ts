
import type { DiscountType } from "@/types/product";

export type WishlistProduct = {
  id: string;
  title: string;
  description: string;
  rating: number;
  ratings: number;
  stock: number;
  price: string;
  discountType: DiscountType | "PERCENTAGE";
  discountValue: string | null;
  cover: string;
  gallery: string;
  category: {
    id: string;
    title: string;
  } | null;
  subCategory: {
    id: string;
    title: string;
  } | null;
};

export type WishlistItem = {
  id: string;
  productId: string;
  createdAt: string;
  product: WishlistProduct;
};

export type WishlistResponse = {
  status: boolean;
  code: number;
  message?: string;
  payload: {
    wishlistItems: WishlistItem[];
  };
};

export type WishlistMutationResponse = {
  status: boolean;
  code: number;
  message?: string;
};
