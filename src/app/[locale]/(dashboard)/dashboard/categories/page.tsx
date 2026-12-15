import { getTranslations } from "next-intl/server";

export default async function DashboardCategoriesPage() {
  const t = await getTranslations("dashboard");

  return (
    <section>
      <h1 className="text-2xl font-bold text-text-plain">{t("navigation.categories")}</h1>
    </section>
  );
}
