import { useTranslations } from "next-intl";
import type { ReactNode } from "react";

type OrdersShellProps = {
  children: ReactNode;
};

// The page frame (title + width), shared by the page and its loading state.
export function OrdersShell({ children }: OrdersShellProps) {
  const t = useTranslations("orders");

  return (
    <main className="container mx-auto px-8 py-12">
      <h1 className="mb-6 text-5xl font-bold text-text-plain">{t("title")}</h1>
      {children}
    </main>
  );
}
