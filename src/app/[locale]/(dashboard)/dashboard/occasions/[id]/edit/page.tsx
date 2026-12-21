import { getTranslations, setRequestLocale } from "next-intl/server";

import { OccasionForm } from "@/shared/components/dashboard/occasions/occasion-form";
import {
  OccasionNotFoundState,
  OccasionsErrorState,
} from "@/shared/components/dashboard/occasions/occasions-states";
import { getOccasionById } from "@/shared/lib/actions/occasions/get-occasions.server";

export default async function EditOccasionPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const result = await getOccasionById(id);

  if (!result.ok) {
    if (result.error === "notFound") {
      return <OccasionNotFoundState />;
    }

    const t = await getTranslations("dashboard.occasions.errors");
    return (
      <OccasionsErrorState
        message={result.message || t(result.error)}
        showBackLink
      />
    );
  }

  return <OccasionForm mode="edit" initialOccasion={result.data} />;
}
