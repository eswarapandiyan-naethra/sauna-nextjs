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
      className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 disabled:opacity-50"
    >
      {isPending ? "Adding..." : "Add to Cart"}
    </button>
  );
}