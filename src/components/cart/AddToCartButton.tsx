/* ---------- Client Component for Cart ---------- */
"use client";
import { useTransition } from "react";
import { useCartStore } from "@/store/cartStore";

export default function AddToCartButton({
  id,
  name,
  price,
  image,
}: {
  id: number;
  name: string;
  price: number;
  image: string;
}) {
  const addToCart = useCartStore((state) => state.addToCart);
  const [isPending, startTransition] = useTransition();

  const handleAdd = () => {
    startTransition(() => {
      addToCart({ id, name, price, qty: 1, image });
    });
  };

  return (
    <button
      onClick={handleAdd}
      disabled={isPending}
      // className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 disabled:opacity-50"
      className="mt-4 inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-[12px] bg-green-700 text-white hover:bg-emerald-800 text-[16px] font-semibold"
    >
      {isPending ? "Adding..." : "Add to Cart"}
    </button>
  );
}
