import { setRequestLocale } from "next-intl/server";
import { Suspense } from "react";

import { OccasionsListView } from "@/shared/components/dashboard/occasions/occasions-list-view";
import { OccasionsLoadingSkeleton } from "@/shared/components/dashboard/occasions/occasions-states";
import { getOccasions } from "@/shared/lib/actions/occasions/get-occasions.server";

type SearchParams = Record<string, string | string[] | undefined>;

const FIRST_PAGE = 1;
const DEFAULT_LIMIT = 10;

function firstParam(value: string | string[] | undefined): string {
  const raw = Array.isArray(value) ? value[0] : value;
  return typeof raw === "string" ? raw.trim() : "";
}

function toPositiveInt(value: string, fallback: number): number {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

export default async function DashboardOccasionsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<SearchParams>;
}) {
  const [{ locale }, resolvedSearchParams] = await Promise.all([params, searchParams]);
  setRequestLocale(locale);

  const page = toPositiveInt(firstParam(resolvedSearchParams.page), FIRST_PAGE);
  const limit = toPositiveInt(firstParam(resolvedSearchParams.limit), DEFAULT_LIMIT);
  const search = firstParam(resolvedSearchParams.search);

  const result = await getOccasions({ page, limit, search });

  return (
    <Suspense fallback={<OccasionsLoadingSkeleton />}>
      <OccasionsListView
        initialData={result.ok ? result.data : null}
        initialSearch={search}
        initialError={result.ok ? null : { code: result.error, message: result.message }}
      />
    </Suspense>
  );
}
