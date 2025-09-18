"use client";

import { useCartStore } from "@/store/cartStore";
import { createOrder } from "@/services/orderService";
import { useState } from "react";

export default function CheckoutPage() {
  const { items, clearCart } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState<number | null>(null);

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const orderData = {
        payment_method: "cod",
        payment_method_title: "Cash on Delivery",
        set_paid: false,
        billing: {
          first_name: "John",
          last_name: "Doe",
          address_1: "123 Street",
          city: "New York",
          state: "NY",
          postcode: "10001",
          country: "US",
          email: "john@example.com",
          phone: "1234567890",
        },
        shipping: {
          first_name: "John",
          last_name: "Doe",
          address_1: "123 Street",
          city: "New York",
          state: "NY",
          postcode: "10001",
          country: "US",
        },
        line_items: items.map((i) => ({
          product_id: i.id,
          quantity: i.qty,
        })),
      };

      const order = await createOrder(orderData);
      setOrderId(order.id);
      clearCart();
    } catch (error) {
      console.error("Order creation failed:", error);
    } finally {
      setLoading(false);
    }
  };

  if (orderId) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-xl font-bold text-green-600">
          🎉 Order #{orderId} placed successfully!
        </h2>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>
      <p className="mb-4">Total: ${total.toFixed(2)}</p>

      <button
        onClick={handleCheckout}
        disabled={loading || items.length === 0}
        className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Placing Order..." : "Place Order"}
      </button>
    </div>
  );
}
