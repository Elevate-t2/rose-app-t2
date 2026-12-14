import { useTranslations } from "next-intl";

import { Button } from "@/shared/ui/button";

export function ListEmpty({ message }: { message: string }) {
  return (
    <p className="flex flex-1 items-center justify-center text-center text-sm text-text-muted">
      {message}
    </p>
  );
}

export function ListError({ message, onRetry }: { message: string; onRetry: () => void }) {
  // Translation
  const t = useTranslations("dashboard.overviewStats");

  return (
    <div
      role="alert"
      className="flex flex-1 flex-col items-center justify-center gap-3 text-center"
    >
      <p className="text-sm text-text-danger">{message}</p>
      <Button variant="outline" size="sm" onClick={onRetry}>
        {t("retry")}
      </Button>
    </div>
  );
}
