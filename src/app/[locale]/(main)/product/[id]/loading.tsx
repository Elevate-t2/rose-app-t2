import { getTranslations } from "next-intl/server";

export default async function ProductDetailsLoading() {
  const t = await getTranslations("home.product");

  return (
    <div className="container mx-auto px-4 py-8 sm:px-8 sm:py-12" aria-busy="true">
      <span className="sr-only">{t("loadingDetails")}</span>
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="space-y-4">
          <div className="aspect-square animate-pulse rounded-2xl bg-bg-muted" />
          <div className="flex gap-3">
            {Array.from({ length: 4 }, (_, index) => (
              <div
                key={index}
                className="size-20 shrink-0 animate-pulse rounded-lg bg-bg-muted"
              />
            ))}
          </div>
        </div>

        <section className="flex min-h-[34rem] flex-col">
          <div className="h-9 w-3/4 animate-pulse rounded bg-bg-muted" />
          <div className="mt-3 h-8 w-2/3 animate-pulse rounded bg-bg-muted" />
          <hr className="my-5 border-border-subtle" />
          <div className="h-6 w-1/2 animate-pulse rounded bg-bg-muted" />
          <hr className="my-5 border-border-subtle" />
          <div className="min-h-0 max-h-64 flex-1 space-y-3">
            <div className="h-4 w-full animate-pulse rounded bg-bg-muted" />
            <div className="h-4 w-full animate-pulse rounded bg-bg-muted" />
            <div className="h-4 w-4/5 animate-pulse rounded bg-bg-muted" />
          </div>
          <div className="mt-auto flex gap-3 pt-8">
            <div className="size-14 animate-pulse rounded-xl bg-bg-muted" />
            <div className="h-14 flex-1 animate-pulse rounded-xl bg-bg-muted" />
          </div>
        </section>
      </div>
    </div>
  );
}
