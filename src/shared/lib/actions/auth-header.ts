import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";

export async function getAuthHeader(): Promise<Record<string, string>> {
  const session = await getServerSession(authOptions);
  const accessToken = session?.accessToken;
  return accessToken ? { Authorization: `Bearer ${accessToken}` } : {};
}
