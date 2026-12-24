import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { Button } from "@/shared/ui/button";
import { SystemMessage } from "@/shared/components/system-message/system-message";

export async function DashboardNotFoundView() {
  const t = await getTranslations("notFound");

  return (
    <SystemMessage
      as="div"
      title={t("title")}
      description={t("description")}
      titleId="dashboard-not-found-title"
      image={{ src: "/images/auth/notF.png", alt: "", width: 710, height: 315 }}
      sectionClassName="max-w-none"
      action={
        <Button
          asChild
          variant="outline"
          size="sm"
          className="border-border-subtle text-text-plain hover:bg-bg-muted"
        >
          <Link href="/">{t("homeAction")}</Link>
        </Button>
      }
    />
  );
}
