import { apiClient } from "@/lib/wooClient";

export async function getAllMenus() {
  const { data } = await apiClient.get(`/menus/v1/menus`);
  return data;
}

export async function getMenuBySlug(slug: string) {
  const { data } = await apiClient.get(`/menus/v1/menus/${slug}`);
  return data;
}
