import { getTranslations } from "next-intl/server";

import { OverviewCharts } from "@/shared/components/dashboard/overview-charts";

export default async function DashboardPage() {
  const t = await getTranslations("dashboard");

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-plain">{t("navigation.overview")}</h1>

        <p className="mt-2 text-sm text-text-soft">{t("overviewDescription")}</p>
      </div>

      <OverviewCharts />
    </section>
  );
}
