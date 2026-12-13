import { useTranslations } from "next-intl";

import { Button } from "@/shared/ui/button";

const SKELETON_ROW_IDS = ["row-1", "row-2", "row-3", "row-4", "row-5", "row-6"];

export function ListLoading({ label }: { label: string }) {
  return (
    <div role="status" className="flex flex-1 flex-col gap-2 overflow-hidden">
      {SKELETON_ROW_IDS.map((rowId) => (
        <span
          key={rowId}
          aria-hidden="true"
          className="block h-8 w-full shrink-0 animate-pulse rounded-md bg-bg-soft"
        />
      ))}
      <span className="sr-only">{label}</span>
    </div>
  );
}

export function ListEmpty({ message }: { message: string }) {
  return (
    <p className="flex flex-1 items-center justify-center text-center text-sm text-text-muted">
      {message}
    </p>
  );
}

export function ListError({ message, onRetry }: { message: string; onRetry: () => void }) {
  // Translation
  const t = useTranslations("overviewStats");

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
