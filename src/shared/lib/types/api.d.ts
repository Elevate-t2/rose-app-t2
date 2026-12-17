export interface ApiSuccess<T> {
    status: true;
    code: number;
    payload: T;
}

export type ActionErrorCode =
    | "notConfigured"
    | "unauthenticated"
    | "network"
    | "badRequest"
    | "unknown";

export type FetchResult<T> = { ok: true; data: T } | { ok: false; code: ActionErrorCode };
