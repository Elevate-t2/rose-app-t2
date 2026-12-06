"use client";

import { Phone } from "lucide-react";

import { cn } from "@/shared/lib/utils/tailwindcn.utils";
import type { Address } from "@/shared/lib/types/checkout/address";
import { useCheckoutState } from "./checkout-state-provider";

type CheckoutAddressListProps = {
  addresses: Address[];
  ariaLabel: string;
  emptyMessage: string;
};

export function CheckoutAddressList({
  addresses,
  ariaLabel,
  emptyMessage,
}: CheckoutAddressListProps) {
  const { selectedAddress, selectAddress } = useCheckoutState();

  return (
    <ul aria-label={ariaLabel} className="max-h-[26rem] space-y-2 overflow-y-auto">
      {addresses.length === 0 ? (
        <li className="py-6 text-center text-sm text-text-muted">{emptyMessage}</li>
      ) : (
        addresses.map((address) => {
          const isSelected = address.id === selectedAddress?.id;

          return (
            <li key={address.id}>
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => selectAddress(address)}
                className={cn(
                  "flex w-full flex-row items-start justify-between gap-3 rounded-xl border px-3 py-2.5 text-start transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  isSelected
                    ? "border-bg-soft bg-bg-primary-strong text-text-inverse"
                    : "border-border bg-bg-plain text-text-primary hover:bg-bg-soft"
                )}
              >
                <span className="flex min-w-0 flex-col items-start gap-1">
                  <span className="text-base font-semibold leading-5">{address.city}</span>
                  <span
                    className={cn(
                      "max-w-full truncate rounded-full px-2 py-0.5 text-xs leading-4",
                      isSelected ? "bg-bg-inverse text-text-inverse" : "bg-bg-soft text-text-plain"
                    )}
                  >
                    {address.street}
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-1.5 pt-0.5 text-xs">
                  <Phone
                    aria-hidden="true"
                    className={cn(
                      "size-5 rounded-full p-1",
                      isSelected
                        ? "bg-bg-subtle text-text-primary"
                        : "bg-bg-danger text-text-inverse"
                    )}
                  />
                  <span dir="ltr">{address.phone}</span>
                </span>
              </button>
            </li>
          );
        })
      )}
    </ul>
  );
}
