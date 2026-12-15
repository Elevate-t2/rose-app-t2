import type {
  ApiOrder,
  ApiOrderItem,
  DeliveryStatus,
  OrderItemView,
  OrderStatus,
  OrderView,
  PaymentMethod,
} from "../types/order";

const PAID_STATUS = "PAID";
const ORDER_NUMBER_FALLBACK_LENGTH = 8;

// API value (upper snake case) -> value used by the UI.
const ORDER_STATUS_BY_API_VALUE: Record<string, OrderStatus> = {
  PENDING: "inProgress",
  PROCESSING: "inProgress",
  IN_PROGRESS: "inProgress",
  SHIPPED: "inProgress",
  DELIVERED: "done",
  CANCELED: "canceled",
  CANCELLED: "canceled",
  COMPLETED: "done",
  DONE: "done",
};

// The API has no delivery field, so delivery is derived from the order status.
const DELIVERY_STATUS_BY_ORDER_STATUS: Record<string, DeliveryStatus> = {
  PENDING: "pending",
  PROCESSING: "pending",
  SHIPPED: "pending",
  CANCELED: "canceled",
  CANCELLED: "canceled",
  DELIVERED: "delivered",
};

const PAYMENT_METHOD_BY_API_VALUE: Record<string, PaymentMethod> = {
  CASH_ON_DELIVERY: "cash",
  CASH: "cash",
  CREDIT_CARD: "card",
  CARD: "card",
  VISA: "card",
};

function normalizeApiValue(value: string | undefined): string {
  return (value ?? "").trim().toUpperCase().replace(/[\s-]+/g, "_");
}

function lookup<T>(table: Record<string, T>, value: string | undefined, fallback: T): T {
  return table[normalizeApiValue(value)] ?? fallback;
}

function mapOrderItem(item: ApiOrderItem): OrderItemView {
  return {
    id: item.id,
    title: item.product.title,
    cover: item.product.cover,
    rating: item.product.rating ?? 0,
    ratings: item.product.ratings ?? 0,
    quantity: item.quantity,
    lineTotal: Number(item.price) * item.quantity,
  };
}

export function mapOrder(order: ApiOrder): OrderView {
  return {
    id: order.id,
    number: order.id.slice(0, ORDER_NUMBER_FALLBACK_LENGTH).toUpperCase(),
    createdAt: order.createdAt,
    status: lookup(ORDER_STATUS_BY_API_VALUE, order.status, "unknown"),
    isPaid: normalizeApiValue(order.paymentStatus) === PAID_STATUS,
    paymentMethod: lookup(PAYMENT_METHOD_BY_API_VALUE, order.paymentMethod, "unknown"),
    deliveryStatus: lookup(DELIVERY_STATUS_BY_ORDER_STATUS, order.status, "unknown"),
    total: Number(order.total),
    items: (order.orderItems ?? []).map(mapOrderItem),
  };
}
