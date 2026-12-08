import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

export function OrdersEmpty() {
  const t = useTranslations("orders");

  return (
    <div className="space-y-3 py-16 text-center">
      <p className="text-xl font-semibold text-text-plain">{t("empty")}</p>
      <p className="text-text-muted">{t("emptyDescription")}</p>
      <Link href="/product" className="inline-block font-medium text-text-primary underline">
        {t("startShopping")}
      </Link>
    </div>
  );
}
