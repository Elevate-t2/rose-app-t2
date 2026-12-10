
import type { ProfileResponse } from "../types/profile";

export async function getProfile(): Promise<ProfileResponse> {
  const response = await fetch("/api/account/profile", {
    cache: "no-store",
  });

  const text = await response.text();

  if (!text.trim()) {
    throw new Error(
      `Profile API returned an empty response. Status: ${response.status}`
    );
  }

  let data: ProfileResponse & { message?: string };

  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("Profile API returned invalid JSON.");
  }

  if (!response.ok || !data.status) {
    throw new Error(data.message || "Failed to fetch profile");
  }

  return data;
}
