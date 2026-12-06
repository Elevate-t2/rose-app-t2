import "server-only";

import { NextRequest, NextResponse } from "next/server";

import { buildUrl } from "@/shared/lib/utils/api";

export async function GET(request: NextRequest) {
  try {
    if (!process.env.API_URL) {
      return NextResponse.json(
        { status: false, code: 500, message: "API_URL is not configured" },
        { status: 500 }
      );
    }

    const searchParams = request.nextUrl.searchParams;
    const search = searchParams.get("search")?.trim();

    const upstreamUrl = buildUrl("/api/occasions", {
      page: searchParams.get("page") || "1",
      limit: searchParams.get("limit") || "20",
      search: search || undefined,
    });

    const response = await fetch(upstreamUrl, { cache: "no-store" });
    const data = await response.json();

    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error("occasions proxy error:", error);

    return NextResponse.json(
      { status: false, code: 500, message: "Failed to fetch occasions" },
      { status: 500 }
    );
  }
}