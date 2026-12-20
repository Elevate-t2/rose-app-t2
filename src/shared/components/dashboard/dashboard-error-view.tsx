"use client";

import { useTranslations } from "next-intl";

import { Button } from "@/shared/ui/button";
import { SystemMessage } from "@/shared/components/system-message/system-message";

interface DashboardErrorViewProps {
  reset: () => void;
}

export function DashboardErrorView({ reset }: DashboardErrorViewProps) {
  const t = useTranslations("systemError");

  return (
    <SystemMessage
      as="div"
      title={t("title")}
      description={t("description")}
      titleId="dashboard-error-title"
      image={{ src: "/images/auth/server-down 1.png", alt: "", width: 400, height: 400 }}
      action={
        <Button onClick={reset} className="w-full sm:w-auto">
          {t("retry")}
        </Button>
      }
    />
  );
}
