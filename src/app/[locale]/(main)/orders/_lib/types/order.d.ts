import type { ActionErrorCode } from "@/app/[locale]/account/lib/types/account";

// What the backend returns (shape taken from the real POST /api/orders response).
// Money values come as strings. There is no orderNumber and no deliveryStatus field.
export interface ApiOrderItem {
  id: string;
  quantity: number;
  price: string;
  product: {
    id: string;
    title: string;
    cover: string | null;
    // Missing in the list endpoint, present in GET /api/orders/{id}.
    rating?: number;
    ratings?: number;
  };
}

export interface ApiOrder {
  id: string;
  status: string;
  paymentStatus: string;
  paymentMethod: string;
  total: string;
  trackingNumber: string | null;
  createdAt: string;
  orderItems?: ApiOrderItem[];
}

// What the components use. The mapper is the only place that knows the API names.
export type OrderStatus = "inProgress" | "canceled" | "done" | "unknown";
export type DeliveryStatus = "pending" | "canceled" | "delivered" | "unknown";
export type PaymentMethod = "cash" | "card" | "unknown";

export interface OrderItemView {
  id: string;
  title: string;
  cover: string | null;
  rating: number;
  ratings: number;
  quantity: number;
  lineTotal: number;
}

export interface OrderView {
  id: string;
  number: string;
  createdAt: string;
  status: OrderStatus;
  isPaid: boolean;
  paymentMethod: PaymentMethod;
  deliveryStatus: DeliveryStatus;
  total: number;
  items: OrderItemView[];
}

export interface OrdersPage {
  orders: OrderView[];
  page: number;
  totalPages: number;
}

export type OrdersResult = { ok: true; page: OrdersPage } | { ok: false; code: ActionErrorCode };
