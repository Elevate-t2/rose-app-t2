import { ActionError } from "@/shared/lib/errors/action-error";

import { changePasswordAction } from "./account-settings.actions";
import type { ChangePasswordPayload } from "../types/change-password";

export async function changePassword(payload: ChangePasswordPayload): Promise<void> {
  const result = await changePasswordAction(payload);
  if (!result.ok) throw new ActionError(result.code);
}
