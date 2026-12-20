"use client";

import { useTranslations } from "next-intl";

import { Button } from "@/shared/ui/button";
import { SystemMessage } from "@/shared/components/system-message/system-message";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("systemError");

  return (
    <SystemMessage
      title={t("title")}
      description={t("description")}
      titleId="system-error-title"
      image={{ src: "/images/auth/server-down 1.png", alt: "", width: 400, height: 400 }}
      actionClassName="flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
      action={
        <Button onClick={reset} className="w-full sm:w-auto">
          {t("retry")}
        </Button>
      }
    />
  );
}
