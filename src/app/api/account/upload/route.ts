
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const API_URL = process.env.API_URL;

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json(
        { status: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    if (!API_URL) {
      return NextResponse.json(
        { status: false, message: "API_URL is not configured" },
        { status: 500 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("image");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { status: false, message: "Image file is required" },
        { status: 400 }
      );
    }

    const response = await fetch(`${API_URL}/api/upload`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
      cache: "no-store",
    });

    const text = await response.text();

    if (!text.trim()) {
      return NextResponse.json(
        { status: false, message: "Backend returned an empty response" },
        { status: 502 }
      );
    }

    let data;

    try {
      data = JSON.parse(text);
    } catch {
      return NextResponse.json(
        { status: false, message: "Backend returned invalid JSON" },
        { status: 502 }
      );
    }

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Upload error:", error);

    return NextResponse.json(
      { status: false, message: "Upload failed" },
      { status: 500 }
    );
  }
}
