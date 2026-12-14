"use client";

import { useTranslations } from "next-intl";

import { Button } from "@/shared/ui/button";
import Image from "next/image";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("systemError");

  return (
    <main className="flex min-h-screen items-center justify-center bg-bg-plain px-4 py-12">
      <section
        aria-labelledby="system-error-title"
        className="flex w-full max-w-2xl flex-col items-center text-center"
      >
        <Image
          src="/images/auth/server-down 1.png"
          alt=""
          width={400}
          height={400}
          className="object-contain"
        />

        <h1 className="text-xl font-semibold text-text-plain sm:text-2xl" id="system-error-title">
          {t("title")}
        </h1>
        <p className="mt-2 max-w-md text-xs leading-5 text-text-muted sm:text-sm">
          {t("description")}
        </p>
        <div
          aria-hidden="true"
          className="mt-3 mb-5 w-full max-w-sm border-t border-border-subtle"
        />
        <div className="flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <Button onClick={reset} className="w-full sm:w-auto">
            {t("retry")}
          </Button>
        </div>
      </section>
    </main>
  );
}
