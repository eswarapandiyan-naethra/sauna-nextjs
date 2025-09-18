// src/services/pageService.ts
import { wpClient } from "@/lib/wooClient";

export async function getPageById(pageId: number) {
  const { data } = await wpClient.get(`/pages/${pageId}`);
  return data;
} 
