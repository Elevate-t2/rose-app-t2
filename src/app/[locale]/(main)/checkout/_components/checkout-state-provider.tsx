"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

import type { Address } from "@/shared/lib/types/checkout/address";

type CheckoutState = {
  selectedAddress: Address | null;
  selectAddress: (address: Address) => void;
};

type CheckoutStateProviderProps = {
  children: ReactNode;
  initialSelectedAddress: Address | null;
};

const CheckoutStateContext = createContext<CheckoutState | null>(null);

export function CheckoutStateProvider({
  children,
  initialSelectedAddress,
}: CheckoutStateProviderProps) {
  const [selectedAddress, setSelectedAddress] = useState(initialSelectedAddress);
  const checkoutState = {
    selectedAddress,
    selectAddress: setSelectedAddress,
  };

  return (
    <CheckoutStateContext.Provider value={checkoutState}>
      {children}
    </CheckoutStateContext.Provider>
  );
}

export function useCheckoutState() {
  const checkoutState = useContext(CheckoutStateContext);

  if (!checkoutState) {
    throw new Error("useCheckoutState must be used within CheckoutStateProvider");
  }

  return checkoutState;
}
