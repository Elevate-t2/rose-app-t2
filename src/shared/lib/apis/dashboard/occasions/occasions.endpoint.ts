export const OCCASIONS_ENDPOINTS = {
  LIST: "/api/occasions",
  BY_ID: (id: string) => `/api/occasions/${encodeURIComponent(id)}`,
  CREATE: "/api/occasions",
  UPDATE: (id: string) => `/api/occasions/${encodeURIComponent(id)}`,
  DELETE: (id: string) => `/api/occasions/${encodeURIComponent(id)}`,
  UPLOAD_IMAGE: "/api/upload",
} as const;
