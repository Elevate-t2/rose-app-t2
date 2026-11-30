"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";

import { Button } from "@/shared/ui/button";

export default function ProductDetailsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("home.product");

  useEffect(() => {
    console.error("Product details route failed", error);
  }, [error]);

  return (
    <div className="container mx-auto flex min-h-[34rem] flex-col items-center justify-center px-8 py-12 text-center">
      <div role="alert" className="max-w-lg">
        <h2 className="text-2xl font-semibold text-text-plain">{t("loadErrorTitle")}</h2>
        <p className="mt-3 text-text-soft">{t("loadErrorMessage")}</p>
        <Button type="button" className="mt-6" onClick={reset}>
          {t("retry")}
        </Button>
      </div>
    </div>
  );
}
