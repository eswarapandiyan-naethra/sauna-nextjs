"use client";

import { useEffect, useMemo, useState } from "react";
import type { Product } from "@/types/product";
import type { ProductSortOption } from "@/services/categoryService";
import ProductCard from "@/components/product/productCard";
import SortControl from "./SortControl";

interface CategoryNode {
  id: number;
  name: string;
  slug: string;
  parent: number;
}

interface Props {
  parentCategoryId: number; // current category id (the "child" in your example like Other)
  initialProducts: Product[]; // initial products for the parent category
  initialSubcategories?: CategoryNode[]; // pre-fetched subcategories for better performance
}

export default function DynamicCategorySection({
  parentCategoryId,
  initialProducts,
  initialSubcategories = [],
}: Props) {
  const [models, setModels] = useState<CategoryNode[]>(initialSubcategories);
  const [activeModelId, setActiveModelId] = useState<number | null>(null);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [loading, setLoading] = useState(false);
  const [sort, setSort] = useState<ProductSortOption>("featured");

  // load subcategories (models) for the chosen child category
  useEffect(() => {
    // If we already have subcategories from server-side, use them
    if (initialSubcategories.length > 0) {
      setModels(initialSubcategories);
      setActiveModelId(null);
      return;
    }

    // Otherwise, fetch them client-side
    let cancelled = false;
    async function loadSubcategories() {
      try {
        const res = await fetch(`/api/categories?parent=${parentCategoryId}`, {
          cache: "no-store",
        });
        const data: CategoryNode[] = await res.json();
        if (!cancelled) {
          setModels(data);
          // Default to "All" view
          setActiveModelId(null);
        }
      } catch (_) {
        if (!cancelled) setModels([]);
      }
    }
    loadSubcategories();
    return () => {
      cancelled = true;
    };
  }, [parentCategoryId, initialSubcategories]);

  // when a model (subcategory) is active, fetch products for that model
  useEffect(() => {
    let cancelled = false;
    async function loadProducts() {
      if (!activeModelId) {
        setProducts(initialProducts);
        return;
      }
      setLoading(true);
      try {
        const res = await fetch(
          `/api/products?category=${activeModelId}&sort=${sort}&per_page=24`,
          { cache: "no-store" }
        );
        const data: Product[] = await res.json();
        if (!cancelled) setProducts(data);
      } catch (_) {
        if (!cancelled) setProducts([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    loadProducts();
    return () => {
      cancelled = true;
    };
  }, [activeModelId, sort, initialProducts]);

  const sortedProducts = useMemo(() => {
    const copy = [...products];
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
        return copy;
    }
  }, [products, sort]);

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 mb-12">
        <div className="flex flex-wrap gap-3 text-[16px]">
          {/* All button */}
          <button
            onClick={() => setActiveModelId(null)}
            className={
              "px-4 py-2 rounded-md ring-1 ring-slate-300 " +
              (activeModelId === null
                ? "bg-green-700 text-white"
                : "hover:bg-slate-50")
            }
          >
            All
          </button>

          {models.length === 0 ? (
            <span className="text-slate-500">No models</span>
          ) : (
            models.map((m) => (
              <button
                key={m.id}
                onClick={() => setActiveModelId(m.id)}
                className={
                  "px-4 py-2 rounded-md ring-1 ring-slate-300 " +
                  (m.id === activeModelId
                    ? "bg-green-700 text-white"
                    : "hover:bg-slate-50")
                }
              >
                {m.name}
              </button>
            ))
          )}
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-black font-semibold text-[16px]">
            {sortedProducts.length} PRODUCTS
          </span>
          <span className="text-slate-500">Sort by:</span>
          <SortControl value={sort} onChange={setSort} />
        </div>
      </div>

      {loading ? (
        <p className="text-center text-slate-500">Loading products…</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {sortedProducts.length === 0 ? (
            <p className="col-span-full text-center text-slate-500">
              No products found in this model.
            </p>
          ) : (
            sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          )}
        </div>
      )}
    </>
  );
}
