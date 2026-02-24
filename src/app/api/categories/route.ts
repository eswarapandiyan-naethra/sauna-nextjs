import { NextResponse } from "next/server";
import { wcClient } from "@/lib/wooClient";

// GET /api/categories?parent=ID&slug=slug
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const parent = searchParams.get("parent");
  const slug = searchParams.get("slug");

  try {
    const { data } = await wcClient.get("/products/categories", {
      params: {
        parent: parent ?? undefined,
        slug: slug ?? undefined,
        per_page: 100,
        hide_empty: true,
      },
    });
    const response = NextResponse.json(data);
    // Add caching headers for better performance
    response.headers.set('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    return response;
  } catch (error: any) {
    return NextResponse.json(
      { message: error?.message || "Failed to load categories" },
      { status: 500 }
    );
  }
}


