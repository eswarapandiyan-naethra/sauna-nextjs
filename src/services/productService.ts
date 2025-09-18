import { wcClient, wpClient } from "@/lib/wooClient";
import { Product } from "@/types/product";

export async function getProducts(): Promise<Product[]> {
  const { data } = await wcClient.get("/products", {
    params: { per_page: 3 ,status: 'publish'}, // limit products per page
  });
  return data;
}

export async function getProductBySlug(slug: string): Promise<Product> {
  const { data } = await wcClient.get("/products", {
    params: { slug ,status: 'publish' },
  });
  return data[0]; // WooCommerce returns an array
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const { data } = await wcClient.get("/products", {
    params: { per_page: 8, featured: true, status: 'publish' },
  });
  return data;
}

export async function getLatestProducts(): Promise<Product[]> {
  const { data } = await wcClient.get("/products", {
    params: { per_page: 8, status:'publish'  , orderby: "date", order: "desc" },
  });
  return data;
}