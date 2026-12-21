import { setRequestLocale } from "next-intl/server";

import { OccasionForm } from "@/shared/components/dashboard/occasions/occasion-form";

export default async function NewOccasionPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <OccasionForm mode="create" />;
}
