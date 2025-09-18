import { wcClient } from "@/lib/wooClient";
import { Product } from "@/types/product";
// Existing: get by IDs
export async function getCategoriesByIds(catIds: number[]) {
  const categories = [];
  for (const id of catIds) {
    const { data } = await wcClient.get(`/products/categories/${id}`);
    categories.push(data);
  }
  return categories;
}

// 🆕 Get categories by slug
export async function getCategoryBySlug(slug: string) {
  const { data } = await wcClient.get("/products/categories", {
    params: { slug },
  });
  return data[0]; // WooCommerce returns an array
}

export async function getProductsByCategory(categoryId: number): Promise<Product[]> {
  const { data } = await wcClient.get("/products", {
    params: { category: categoryId, status: "publish", per_page: 20 },
  });
  return data;
}


