import type { ActionResult } from "@/shared/lib/types/action-result";

type ApiErrorDetail = { path?: string; message?: string };

type ApiErrorBody = {
  message?: string | string[];
  errors?: ApiErrorDetail[];
} | null;

const formatErrorDetail = ({ path, message }: ApiErrorDetail) =>
  path ? `${path}: ${message}` : message;

export async function toActionResult(response: Response): Promise<ActionResult> {
  if (response.ok) return { isSuccess: true };

  const body: ApiErrorBody = await response.json().catch(() => null);
  const message = Array.isArray(body?.message) ? body.message.join(", ") : body?.message;
  const details = body?.errors?.map(formatErrorDetail).filter(Boolean).join(", ");
  const apiMessage = [message, details].filter(Boolean).join(" - ");

  return { isSuccess: false, apiMessage: apiMessage || undefined };
}