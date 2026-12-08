"use client";

import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId, useState } from "react";

import { cn } from "@/shared/lib/utils/tailwindcn.utils";
import type { OrderItemView } from "../_lib/types/order";
import { OrderItem } from "./order-item";

// Three items or more do not fit in "a row and a half": collapse them behind "Show All".
const SHOW_ALL_MIN_ITEMS = 3;

type OrderItemsProps = {
  items: OrderItemView[];
};

export function OrderItems({ items }: OrderItemsProps) {
  // Translation
  const t = useTranslations("orders");

  // State
  const [isExpanded, setIsExpanded] = useState(false);

  // Variables
  const listId = useId();
  const isCollapsed = items.length >= SHOW_ALL_MIN_ITEMS && !isExpanded;

  return (
    <div className="relative rounded-xl bg-bg-plain p-4">
      <ul
        id={listId}
        className={cn("grid gap-4 md:grid-cols-2", isCollapsed && "max-h-56 overflow-hidden")}
      >
        {items.map((item) => (
          <OrderItem key={item.id} item={item} />
        ))}
      </ul>

      {isCollapsed && (
        <div className="absolute inset-x-0 bottom-0 flex justify-center rounded-b-xl bg-linear-to-t from-bg-plain to-transparent pt-16 pb-3">
          <button
            type="button"
            aria-expanded={false}
            aria-controls={listId}
            onClick={() => setIsExpanded(true)}
            className="flex flex-col items-center rounded text-sm font-medium text-text-primary focus-visible:ring-2 focus-visible:ring-ring"
          >
            {t("showAll")}
            <ChevronDown aria-hidden="true" className="size-4" />
          </button>
        </div>
      )}
    </div>
  );
}
