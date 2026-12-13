// src/features/categories/actions.ts
"use server";

import { cookies, headers } from "next/headers";
import { getToken } from "next-auth/jwt";
import type { ActionResult, CategoriesResponse, Category } from "./types";

const API_URL = process.env.API_URL;

function endpoint(path = ""): string {
  if (!API_URL) throw new Error("API_URL environment variable is not set");
  return `${API_URL}/api/categories${path}`;
}

async function authHeader(): Promise<Record<string, string>> {
  try {
    const jwt = await getToken({
      req: {
        headers: Object.fromEntries(await headers()),
        cookies: Object.fromEntries(
          (await cookies()).getAll().map((c) => [c.name, c.value]),
        ),
      } as never,
      secret: process.env.NEXTAUTH_SECRET,
    });
    const token = jwt?.accessToken as string | undefined;
    return token ? { Authorization: `Bearer ${token}`, token } : {};
  } catch (e) {
    console.error("[authHeader] error:", e);
    return {};
  }
}

export async function getCategories(params: {
  page?: number;
  limit?: number;
  search?: string;
}): Promise<CategoriesResponse> {
  const qs = new URLSearchParams();
  qs.set("page", String(params.page ?? 1));
  qs.set("limit", String(params.limit ?? 10));
  if (params.search) qs.set("search", params.search);

  const url = `${endpoint()}?${qs}`;
  const res = await fetch(url, {
    headers: await authHeader(),
    cache: "no-store",
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    console.error("[getCategories] failed:", res.status, url, body);
    throw new Error(`Failed to load categories (${res.status})`);
  }

  return res.json();
}

export async function getCategory(id: string): Promise<Category | null> {
  const res = await fetch(endpoint(`/${id}`), {
    headers: await authHeader(),
    cache: "no-store",
  });
  if (!res.ok) {
    console.error("[getCategory] failed:", res.status, id);
    return null;
  }
  const json = await res.json();
  const payload = json.payload ?? json;
  return payload.category ?? payload.data ?? payload ?? null;
}

export async function createCategory(formData: FormData): Promise<ActionResult> {
  const res = await fetch(endpoint(), {
    method: "POST",
    headers: await authHeader(),
    body: formData,
  });
  const json = await res.json().catch(() => null);
  return {
    success: res.ok,
    message: json?.message ?? (res.ok ? "Category created" : "Failed to create category"),
  };
}

export async function updateCategory(
  id: string,
  data: { title: string },
): Promise<ActionResult> {
  const res = await fetch(endpoint(`/${id}`), {
    method: "PATCH",
    headers: { ...(await authHeader()), "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const json = await res.json().catch(() => null);

  if (!res.ok) {
    console.error("[updateCategory] failed:", res.status, JSON.stringify(json, null, 2));
  }

  return {
    success: res.ok,
    message: json?.message ?? (res.ok ? "Category updated" : "Failed to update category"),
  };
}

export async function deleteCategory(id: string): Promise<ActionResult> {
  const res = await fetch(endpoint(`/${id}`), {
    method: "DELETE",
    headers: await authHeader(),
  });
  const json = await res.json().catch(() => null);
  return {
    success: res.ok,
    message: json?.message ?? (res.ok ? "Category deleted" : "Failed to delete category"),
  };
}