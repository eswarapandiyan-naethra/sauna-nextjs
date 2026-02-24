"use client";

import { useMemo, useState, type ReactNode } from "react";
import SortControl from "./SortControl";
import type { Product } from "@/types/product";
import type { ProductSortOption } from "@/services/categoryService";

interface Props {
  initialProducts: Product[];
  children: (sortedProducts: Product[], sortControl: ReactNode) => ReactNode;
  totalLabel?: boolean;
}

export default function ClientSortedGrid({ initialProducts, children }: Props) {
  const [sort, setSort] = useState<ProductSortOption>("featured");

  const sorted = useMemo(() => {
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

  const control = <SortControl value={sort} onChange={setSort} />;

  return <>{children(sorted, control)}</>;
}
