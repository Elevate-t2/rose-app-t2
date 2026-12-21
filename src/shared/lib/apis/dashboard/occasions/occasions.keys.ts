import type { OccasionsQueryParams } from "@/shared/lib/types/dashboard/occasions";

export const occasionsKeys = {
  all: ["dashboard-occasions"] as const,
  lists: () => [...occasionsKeys.all, "list"] as const,
  list: (params: OccasionsQueryParams) => [...occasionsKeys.lists(), params] as const,
  details: () => [...occasionsKeys.all, "detail"] as const,
  detail: (id: string) => [...occasionsKeys.details(), id] as const,
};
