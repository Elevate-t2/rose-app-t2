import { getTranslations } from "next-intl/server";
import Image from "next/image";

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <main className="flex min-h-screen items-center justify-center bg-bg-plain px-4 py-12">
      <section
        aria-labelledby="not-found-title"
        className="flex w-full flex-col items-center text-center"
      >
        <Image
          src="/images/auth/notF.png"
          alt=""
          width={710}
          height={315}
          className="object-contain"
        />

        <h1 className="text-xl font-semibold text-text-plain sm:text-2xl" id="not-found-title">
          {t("title")}
        </h1>
        <p className="mt-2 max-w-md text-xs leading-5 text-text-muted sm:text-sm">
          {t("description")}
        </p>
        <div
          aria-hidden="true"
          className="mt-3 mb-5 w-full max-w-sm border-t border-border-subtle"
        />
      </section>
    </main>
  );
}
