import {
  Banknote,
  CheckCheck,
  CircleHelp,
  CreditCard,
  Truck,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";

import type { PillTone } from "../_components/status-pill";
import type { DeliveryStatus, OrderStatus, PaymentMethod } from "./types/order";

export const ORDER_STATUS_TONE: Record<OrderStatus, PillTone> = {
  inProgress: "info",
  canceled: "danger",
  done: "success",
  unknown: "neutral",
};

export const DELIVERY_STATUS_DISPLAY: Record<
  DeliveryStatus,
  { icon: LucideIcon; className: string }
> = {
  pending: { icon: Truck, className: "text-text-warning" },
  canceled: { icon: TriangleAlert, className: "text-text-danger" },
  delivered: { icon: CheckCheck, className: "text-text-success" },
  unknown: { icon: CircleHelp, className: "text-text-soft" },
};

export const PAYMENT_METHOD_ICON: Record<PaymentMethod, LucideIcon> = {
  cash: Banknote,
  card: CreditCard,
  unknown: CircleHelp,
};
