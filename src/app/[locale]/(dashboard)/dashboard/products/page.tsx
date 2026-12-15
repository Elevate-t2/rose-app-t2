import { getTranslations } from "next-intl/server";

export default async function DashboardProductsPage() {
  const t = await getTranslations("dashboard");

  return (
    <section>
      <h1 className="text-2xl font-bold text-text-plain">{t("navigation.products")}</h1>
    </section>
  );
}
