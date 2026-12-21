import type { ActionErrorCode } from "@/app/[locale]/account/lib/types/account";

// What the backend returns (shape taken from the real GET /api/orders response).
// Money values come as strings. The API has no order number and no delivery status.
export interface OrderLine {
  id: string;
  quantity: number;
  price: string;
  product: {
    id: string;
    title: string;
    cover: string | null;
  };
}

export interface Order {
  id: string;
  status: string;
  paymentStatus: string;
  paymentMethod: string;
  total: string;
  trackingNumber: string | null;
  createdAt: string;
  orderItems: OrderLine[];
}

export interface OrdersPage {
  orders: Order[];
  page: number;
  totalPages: number;
}

export type OrdersResult = { ok: true; page: OrdersPage } | { ok: false; code: ActionErrorCode };
