export type ActionErrorCode =
  "notConfigured" | "unauthenticated" | "forbidden" | "network" | "badRequest" | "unknown";

export type ActionResult = { ok: true } | { ok: false; code: ActionErrorCode };

export type FetchResult<T> = { ok: true; data: T } | { ok: false; code: ActionErrorCode };

export type ActionDataResult<T> = FetchResult<T>;

export interface ApiSuccess<T> {
  status: true;
  code: number;
  payload: T;
}
