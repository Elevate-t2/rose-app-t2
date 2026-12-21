import { useTranslations } from "next-intl";

const SKELETON_CARDS = 2;

export function OrdersSkeleton() {
  const t = useTranslations("orders");

  return (
    <div role="status" className="space-y-4">
      <span className="sr-only">{t("loading")}</span>
      {Array.from({ length: SKELETON_CARDS }, (_, index) => (
        <div key={index} className="h-72 animate-pulse rounded-xl bg-bg-muted" />
      ))}
    </div>
  );
}
