import "server-only";

import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.API_URL;

export async function GET(request: NextRequest) {
  try {
    if (!API_URL) {
      return NextResponse.json(
        { status: false, code: 500, message: "API_URL is not configured" },
        { status: 500 }
      );
    }

    const searchParams = request.nextUrl.searchParams;

    const params = new URLSearchParams({
      page: searchParams.get("page") || "1",
      limit: searchParams.get("limit") || "20",
    });

    const search = searchParams.get("search")?.trim();

    if (search) {
      params.set("search", search);
    }

    const response = await fetch(
      `${API_URL}/api/occasions?${params.toString()}`,
      { cache: "no-store" }
    );

    const data = await response.json();

    // Pass the backend body through: the occasion filter needs payload.data and payload.metadata
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error("occasions proxy error:", error);

    return NextResponse.json(
      { status: false, code: 500, message: "Failed to fetch occasions" },
      { status: 500 }
    );
  }
}