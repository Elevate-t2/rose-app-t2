import { getTranslations } from "next-intl/server";

export default async function DashboardPage() {
  const t = await getTranslations("dashboard");

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-plain">{t("navigation.overview")}</h1>

        <p className="mt-2 text-sm text-text-soft">{t("overviewDescription")}</p>
      </div>

      <div className="rounded-xl border border-border bg-bg-plain p-6">
        <h2 className="text-lg font-semibold text-text-plain">{t("welcomeTitle")}</h2>

        <p className="mt-2 text-sm text-text-soft">{t("welcomeDescription")}</p>
      </div>
    </section>
  );
}
