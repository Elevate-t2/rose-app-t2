import { useTranslations } from "next-intl";

import { Button } from "@/shared/ui/button";
import { cn } from "@/shared/lib/utils/tailwindcn.utils";

export function ChartSkeleton({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("block w-full flex-1 animate-pulse rounded-xl bg-bg-soft", className)}
    />
  );
}

export function ChartLoading({ label }: { label: string }) {
  return (
    <div role="status" className="flex flex-1 flex-col">
      <ChartSkeleton />
      <span className="sr-only">{label}</span>
    </div>
  );
}

export function ChartEmpty({ message }: { message: string }) {
  return (
    <p className="flex flex-1 items-center justify-center text-center text-sm text-text-muted">
      {message}
    </p>
  );
}

export function ChartError({ message, onRetry }: { message: string; onRetry: () => void }) {
  // Translation
  const t = useTranslations("dashboard");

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
