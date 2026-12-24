import { getTranslations } from "next-intl/server";

import { SystemMessage } from "@/shared/components/system-message/system-message";

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <SystemMessage
      title={t("title")}
      description={t("description")}
      titleId="not-found-title"
      image={{ src: "/images/auth/notF.png", alt: "", width: 710, height: 315 }}
      sectionClassName="max-w-none"
    />
  );
}
