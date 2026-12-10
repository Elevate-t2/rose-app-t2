import type { ChangePasswordPayload } from "../types/change-password";

export async function changePassword(payload: ChangePasswordPayload): Promise<void> {
  const response = await fetch("/api/account/change-password", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const message = (await response.text()).trim();

  if (!response.ok) {
    if (message) {
      let errorMessage = message;
      try {
        const data = JSON.parse(message) as { message?: string; error?: string };
        errorMessage = data.message || data.error || message;
      } catch {
        // The API may return a plain text error instead of JSON.
      }

      throw new Error(errorMessage);
    }
    throw new Error(`Could not change password. Status: ${response.status}`);
  }
}
