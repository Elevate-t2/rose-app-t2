"use client";

import { useTranslations } from "next-intl";

import { Button } from "@/shared/ui/button";

export default function UpdateProductError({ reset }: { error: Error; reset: () => void }) {
  const t = useTranslations("dashboardProductForm");

  return (
    <div className="flex flex-col items-start gap-4 rounded-2xl bg-bg-plain p-6">
      <p role="alert" className="text-text-danger">
        {t("loadError")}
      </p>
      <Button type="button" variant="outline" onClick={reset}>
        {t("retry")}
      </Button>
    </div>
  );
}
