import { getTranslations } from "next-intl/server";
import Image from "next/image";

import { Link } from "@/i18n/navigation";
import { Button } from "@/shared/ui/button";

export default async function UnauthorizedPage({ params }: PageProps<"/[locale]/unauthorized">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "unauthorized" });

  return (
    <main className="flex min-h-screen items-center justify-center bg-bg-plain px-4 py-12">
      <section
        aria-labelledby="unauthorized-title"
        className="flex w-full max-w-2xl flex-col items-center text-center"
      >
        <div className="relative mb-8 size-28 text-text-plain sm:mb-9 sm:size-40">
          <Image
            src="/images/auth/lock-shield.png"
            alt="Unauthorized access"
            width={200}
            height={200}
            className="object-contain"
          />
        </div>
        <h1 className="text-xl font-semibold text-text-plain sm:text-2xl" id="unauthorized-title">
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
          className="mt-3 border-border-subtle text-text-plain hover:bg-bg-muted"
        >
          <Link href="/">{t("homeAction")}</Link>
        </Button>
      </section>
    </main>
  );
}
