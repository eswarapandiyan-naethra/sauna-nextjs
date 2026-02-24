import { NextResponse } from "next/server";
import { wcClient } from "@/lib/wooClient";

// GET /api/products?category=ID&page=1&per_page=20&sort=featured
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const categoryId = searchParams.get("category");
  const page = Number(searchParams.get("page") || 1);
  const perPage = Number(searchParams.get("per_page") || 20);
  const sort = (searchParams.get("sort") || "featured") as
    | "featured"
    | "price_asc"
    | "price_desc"
    | "date_desc";

  if (!categoryId) {
    return NextResponse.json(
      { message: "Missing category parameter" },
      { status: 400 }
    );
  }

  const orderbyMap: Record<string, { orderby?: string; order?: "asc" | "desc" }> = {
    featured: { orderby: "menu_order", order: "asc" },
    price_asc: { orderby: "price", order: "asc" },
    price_desc: { orderby: "price", order: "desc" },
    date_desc: { orderby: "date", order: "desc" },
  };

  const sortParams = orderbyMap[sort] || orderbyMap["featured"];

  try {
    const { data } = await wcClient.get("/products", {
      params: {
        category: categoryId,
        status: "publish",
        per_page: perPage,
        page,
        orderby: sortParams.orderby,
        order: sortParams.order,
      },
    });
    const response = NextResponse.json(data);
    // Add caching headers for better performance
    response.headers.set('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    return response;
  } catch (error: any) {
    return NextResponse.json(
      { message: error?.message || "Failed to load products" },
      { status: 500 }
    );
  }
}


