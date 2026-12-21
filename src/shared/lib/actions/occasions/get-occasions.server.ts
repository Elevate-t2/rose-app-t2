import "server-only";

import { authorizedFetch } from "@/app/[locale]/account/lib/server/authorized-fetch";
import { OCCASIONS_ENDPOINTS } from "@/shared/lib/apis/dashboard/occasions/occasions.endpoint";
import type {
  OccasionActionResult,
  OccasionErrorCode,
  OccasionsListData,
  OccasionsQueryParams,
} from "@/shared/lib/types/dashboard/occasions";
import type { Occasion, PaginatedPayload } from "@/types/product";

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;

function mapFetchErrorCode(code: string, status?: number): OccasionErrorCode {
  if (status === 404) return "notFound";
  if (code === "unauthenticated" || code === "network" || code === "badRequest" || code === "notConfigured") {
    return code;
  }
  return "serverError";
}

function buildOccasionsListPath({ page, limit, search }: OccasionsQueryParams): string {
  const params = new URLSearchParams();
  params.set("page", String(page ?? DEFAULT_PAGE));
  params.set("limit", String(limit ?? DEFAULT_LIMIT));

  const normalizedSearch = search?.trim();
  if (normalizedSearch) {
    params.set("search", normalizedSearch);
  }

  return `${OCCASIONS_ENDPOINTS.LIST}?${params.toString()}`;
}

export async function getOccasions(
  query: OccasionsQueryParams = {}
): Promise<OccasionActionResult<OccasionsListData>> {
  const page = query.page && query.page > 0 ? query.page : DEFAULT_PAGE;
  const limit = query.limit && query.limit > 0 ? query.limit : DEFAULT_LIMIT;

  const result = await authorizedFetch<PaginatedPayload<Occasion> | Occasion[]>(
    buildOccasionsListPath({ page, limit, search: query.search })
  );

  if (!result.ok) {
    return {
      ok: false,
      error: mapFetchErrorCode(result.code, result.status),
      message: result.message,
    };
  }

  if (Array.isArray(result.data)) {
    return {
      ok: true,
      data: {
        data: result.data,
        metadata: {
          page,
          limit,
          total: result.data.length,
          totalPages: Math.max(1, Math.ceil(result.data.length / limit)),
        },
      },
    };
  }

  const items = Array.isArray(result.data?.data) ? result.data.data : [];
  const metadata = result.data?.metadata ?? {
    page,
    limit,
    total: items.length,
    totalPages: Math.max(1, Math.ceil(items.length / limit)),
  };

  return {
    ok: true,
    data: {
      data: items,
      metadata,
    },
  };
}

export async function getOccasionById(id: string): Promise<OccasionActionResult<Occasion>> {
  const occasionId = id.trim();
  if (!occasionId) {
    return { ok: false, error: "notFound" };
  }

  const result = await authorizedFetch<{ occasion?: Occasion } | Occasion>(
    OCCASIONS_ENDPOINTS.BY_ID(occasionId)
  );

  if (result.ok) {
    const payload = result.data;
    const occasion =
      payload && typeof payload === "object" && "occasion" in payload && payload.occasion
        ? payload.occasion
        : (payload as Occasion | undefined);

    if (occasion && typeof occasion.id === "string") {
      return { ok: true, data: occasion };
    }

    return { ok: false, error: "notFound" };
  }

  // Fallback if backend exposes list filtering but does not support single-resource GET.
  if (result.status === 405) {
    const listResult = await getOccasions({ page: 1, limit: 100 });
    if (listResult.ok) {
      const match = listResult.data.data.find((item) => item.id === occasionId);
      if (match) {
        return { ok: true, data: match };
      }
      return { ok: false, error: "notFound" };
    }
  }

  return {
    ok: false,
    error: mapFetchErrorCode(result.code, result.status),
    message: result.message,
  };
}
