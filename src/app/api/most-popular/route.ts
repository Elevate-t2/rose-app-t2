
import { NextResponse } from "next/server";

import { buildUrl } from "@/shared/lib/utils/api";
import { isNewProduct } from "@/shared/lib/utils/product";
import type { ApiResponse, PaginatedPayload, Product } from "@/types/product";

const DEFAULT_LIMIT = 12;

export async function GET(request: Request): Promise<NextResponse> {
    if (!process.env.API_URL) {
        return NextResponse.json(
            { status: false, code: 500, message: "API_URL is not configured" },
            { status: 500 }
        );
    }

    const { searchParams } = new URL(request.url);
    const occasionId = searchParams.get("occasionId") ?? undefined;
    const limit = searchParams.get("limit") ?? String(DEFAULT_LIMIT);

    const upstreamUrl = buildUrl("/products", {
        sortBy: "mostPopular",
        sortOrder: "desc",
        limit,
        occasionId,
    });

    const response = await fetch(upstreamUrl, {
        headers: { Accept: "application/json" },
        next: { revalidate: 60 },
    });

    if (!response.ok) {
        return NextResponse.json(
            {
                status: false,
                code: response.status,
                message: "Failed to fetch most popular products",
            },
            { status: response.status }
        );
    }

    const body = (await response.json()) as ApiResponse<PaginatedPayload<Product>>;

    const nowMs = Date.now();
    const products = body.payload.data.map((product) => ({
        ...product,
        isNew: isNewProduct(product.createdAt, nowMs),
    }));

    return NextResponse.json({
        status: true,
        code: 200,
        payload: products,
    });
}
