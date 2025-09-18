import wooClient from "@/lib/wooClient";

export async function createOrder(orderData: any) {
  const { data } = await wooClient.post("/orders", orderData);
  return data;
}
