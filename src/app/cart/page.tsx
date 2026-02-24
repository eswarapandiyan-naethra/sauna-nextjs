"use client";

import Announcement from "@/components/ui/AnnouncementSection";
import Footer from "@/components/ui/Footer";
import SubscribeSection from "@/components/ui/home/SubscribeSection";
import { useCartStore } from "@/store/cartStore";
import Image from "next/image";
import Link from "next/link";

export default function CartPage() {
  const { items, removeFromCart, updateQty, clearCart } = useCartStore();

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const itemsCount = items.reduce((sum, i) => sum + i.qty, 0);

  const increment = (id: number, qty: number) => updateQty(id, qty + 1);
  const decrement = (id: number, qty: number) =>
    updateQty(id, Math.max(0, qty - 1));

  if (items.length === 0) {
    return (
      <>
        {/* <Announcement />
        <Header /> */}
        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <h1 className="text-[20px] md:text-[30px] font-semibold tracking-tight mb-4">
            Your Cart
          </h1>
          <div className="p-6 text-center border rounded-xl">
            <h2 className="text-xl font-semibold">Your cart is empty</h2>
            <Link
              href="/products"
              className="text-green-700 underline mt-4 inline-block"
            >
              Continue Shopping
            </Link>
          </div>
        </main>
        <SubscribeSection />
        <Footer />
      </>
    );
  }

  return (
    <>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* <Announcement />
        <Header /> */}
        <h1 className="text-[20px] md:text-[30px] font-semibold tracking-tight mb-4">
          Your Cart
        </h1>

        <div className="flex justify-between items-center">
          <p className="text-lg sm:text-xl font-semibold">
            {itemsCount} Items selected
          </p>
          <button
            onClick={clearCart}
            className="text-sm sm:text-base font-semibold text-red-600 hover:text-red-700 underline"
          >
            Remove all
          </button>
        </div>

        <div className="mt-6 space-y-8">
          <section>
            <div className="hidden md:grid grid-cols-12 gap-4 px-4 py-3 text-xs font-semibold text-gray-500 border-b">
              <div className="col-span-6 flex items-center gap-2">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-black accent-black"
                  checked
                  readOnly
                />
                <label className="text-[16px] font-medium text-gray-700">
                  Product
                </label>
              </div>
              <div className="col-span-2 text-[16px] font-medium text-gray-700">
                Quantity
              </div>
              <div className="col-span-3 text-[16px] font-medium text-gray-700">
                Price
              </div>
              <div className="col-span-1 text-[16px] font-medium text-gray-700 text-right">
                Total
              </div>
            </div>

            <div className="divide-y">
              {items.map((item) => (
                <article
                  key={item.id}
                  className="grid grid-cols-12 md:grid-cols-12 gap-4 px-4 py-4 items-center"
                >
                  <div className="col-span-12 md:col-span-6 flex items-start gap-3">
                    <input
                      type="checkbox"
                      className="mt-2 h-4 w-4 text-black accent-black"
                      checked
                      readOnly
                    />
                    <Image
                      src={item.image || "/placeholder.png"}
                      alt={item.name}
                      width={80}
                      height={64}
                      className="h-16 w-20 rounded object-cover ring-1 ring-gray-200"
                    />
                    <div className="flex flex-col items-start">
                      <h3 className="text-sm md:text-base font-semibold">
                        {item.name}
                      </h3>
                      <div className="text-xs md:text-base text-gray-700">
                        &nbsp;
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="pt-3 text-[14px] md:text-sm font-semibold text-black underline hover:text-black"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  <div className="col-span-3 md:col-span-2 flex items-center md:justify-start justify-between mt-2 md:mt-0">
                    <div className="inline-flex items-center border border-gray-300 rounded">
                      <button
                        onClick={() => decrement(item.id, item.qty)}
                        className="px-2 md:px-3 py-2 text-sm md:text-base"
                      >
                        −
                      </button>
                      <span className="px-2 md:px-3 py-2 text-sm md:text-base font-semibold">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => increment(item.id, item.qty)}
                        className="px-2 md:px-3 py-2 text-sm md:text-base"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="col-span-5 md:col-span-3 flex items-center gap-2 text-sm md:text-base text-gray-900 mt-2 md:mt-0">
                    <span className="font-normal text-base md:text-lg">
                      $
                      {item.price.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                  </div>

                  <div className="col-span-4 md:col-span-1 flex items-center md:justify-end justify-start text-base md:text-lg font-normal mt-2 md:mt-0">
                    $
                    {(item.price * item.qty).toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="flex justify-end px-4">
            <div className="w-full max-w-[439px] rounded-xl border border-gray-200 p-5 md:p-6">
              <div className="flex justify-between items-center">
                <span className="text-[16px] font-medium text-gray-700">
                  Subtotal:
                </span>
                <span className="text-[24px] md:text-[28px] font-semibold">
                  $
                  {subtotal.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </div>
              <div className="flex justify-between mt-1 text-[10px] md:text-xs font-normal text-gray-500">
                <span>Taxes and shipping calculated at checkout</span>
              </div>
              <Link
                href="/checkout"
                className="mt-5 w-full flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-5 py-3 text-sm md:text-base font-semibold text-white hover:bg-black"
              >
                CHECKOUT
              </Link>
            </div>
          </section>
        </div>
      </div>
      <SubscribeSection />
      <Footer />
    </>
  );
}
