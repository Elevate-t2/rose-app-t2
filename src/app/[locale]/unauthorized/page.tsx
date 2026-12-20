import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { Button } from "@/shared/ui/button";
import { SystemMessage } from "@/shared/components/system-message/system-message";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/unauthorized">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "unauthorized" });

  return { title: t("metaTitle"), robots: { index: false } };
}

export default async function UnauthorizedPage({ params }: PageProps<"/[locale]/unauthorized">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "unauthorized" });

  return (
    <SystemMessage
      title={t("title")}
      description={t("description")}
      titleId="unauthorized-title"
      image={{ src: "/images/auth/lock-shield.png", alt: "", width: 200, height: 200 }}
      imageWrapperClassName="relative mb-8 size-28 text-text-plain sm:mb-9 sm:size-40"
      action={
        <Button
          asChild
          variant="outline"
          size="sm"
          className="mt-3 border-border-subtle text-text-plain hover:bg-bg-muted"
        >
          <Link href="/">{t("homeAction")}</Link>
        </Button>
      }
    />
  );
}
