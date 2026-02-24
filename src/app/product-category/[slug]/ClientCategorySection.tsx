"use client";

import { useMemo, useState, type ReactNode } from "react";
import type { Product } from "@/types/product";
import type { ProductSortOption } from "@/services/categoryService";
import SortControl from "./SortControl";
import ProductCard from "@/components/product/productCard";

interface Props {
  initialProducts: Product[];
  left?: ReactNode; // left side content in the header row (e.g., model buttons)
}

export default function ClientCategorySection({
  initialProducts,
  left,
}: Props) {
  const [sort, setSort] = useState<ProductSortOption>("featured");

  const sortedProducts = useMemo(() => {
    const copy = [...initialProducts];
    switch (sort) {
      case "price_asc":
        return copy.sort(
          (a, b) =>
            (parseFloat(a.price || a.sale_price || a.regular_price || "0") ||
              0) -
            (parseFloat(b.price || b.sale_price || b.regular_price || "0") || 0)
        );
      case "price_desc":
        return copy.sort(
          (a, b) =>
            (parseFloat(b.price || b.sale_price || b.regular_price || "0") ||
              0) -
            (parseFloat(a.price || a.sale_price || a.regular_price || "0") || 0)
        );
      case "date_desc":
        return copy.sort(
          (a, b) =>
            new Date(b.date_created).getTime() -
            new Date(a.date_created).getTime()
        );
      case "featured":
      default:
        return copy; // keep API order
    }
  }, [initialProducts, sort]);

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 mb-12">
        <div className="flex flex-wrap gap-3 text-[16px]">{left}</div>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-black font-semibold text-[16px]">
            {sortedProducts.length} PRODUCTS
          </span>
          <span className="text-slate-500">Sort by:</span>
          <SortControl value={sort} onChange={setSort} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {sortedProducts.length === 0 ? (
          <p className="col-span-full text-center text-slate-500">
            No products found in this category.
          </p>
        ) : (
          sortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        )}
      </div>
    </>
  );
}
