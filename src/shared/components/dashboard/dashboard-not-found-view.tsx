import { getTranslations } from "next-intl/server";
import Image from "next/image";

import { Link } from "@/i18n/navigation";
import { Button } from "@/shared/ui/button";

export async function DashboardNotFoundView() {
  const t = await getTranslations("notFound");

  return (
    <main className="flex min-h-screen items-center justify-center bg-bg-plain px-4 py-12">
      <section
        aria-labelledby="dashboard-not-found-title"
        className="flex w-full flex-col items-center text-center"
      >
        <Image
          src="/images/auth/notF.png"
          alt=""
          width={710}
          height={315}
          className="object-contain"
        />
        <h1
          className="text-xl font-semibold text-text-plain sm:text-2xl"
          id="dashboard-not-found-title"
        >
          {t("title")}
        </h1>
        <p className="mt-2 max-w-md text-xs leading-5 text-text-muted sm:text-sm">
          {t("description")}
        </p>
        <div
          aria-hidden="true"
          className="mt-3 mb-5 w-full max-w-sm border-t border-border-subtle"
        />
        <Button
          asChild
          variant="outline"
          size="sm"
          className="border-border-subtle text-text-plain hover:bg-bg-muted"
        >
          <Link href="/">{t("homeAction")}</Link>
        </Button>
      </section>
    </main>
  );
}
