import { wcClient } from "@/lib/wooClient";

export async function createOrder(orderData: any) {
  const { data } = await wcClient.post("/orders", orderData);
  return data;
}
