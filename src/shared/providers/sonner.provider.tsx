"use client";

import { useLocale } from "next-intl";
import { useTheme } from "next-themes";
import { Toaster } from "sonner";

export function SonnerProvider() {
  const { resolvedTheme } = useTheme();
  const locale = useLocale();

  return (
    <Toaster
      position={locale === "ar" ? "top-left" : "top-right"}
      theme={resolvedTheme === "dark" ? "dark" : "light"}
      richColors
      closeButton
    />
  );
}
