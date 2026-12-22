"use client";

import { useEffect, useRef } from "react";

// Runs the callback only after the calls stop for `delayMs`.
export function useDebouncedCallback<TArgs extends unknown[]>(
  callback: (...args: TArgs) => void,
  delayMs: number
) {
  // Ref
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Effects
  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  return (...args: TArgs) => {
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => callback(...args), delayMs);
  };
}
