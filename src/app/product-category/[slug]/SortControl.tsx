"use client";

import type { ProductSortOption } from "@/services/categoryService";

interface Props {
  value: ProductSortOption;
  onChange: (value: ProductSortOption) => void;
}

export default function SortControl({ value, onChange }: Props) {
  return (
    <select
      className="px-3 font-[500] py-2 rounded-md ring-1 text-black ring-[#808080] bg-white"
      value={value}
      onChange={(e) => onChange(e.target.value as ProductSortOption)}
    >
      <option value="featured">Featured</option>
      <option value="price_asc">Price: Low to High</option>
      <option value="price_desc">Price: High to Low</option>
      <option value="date_desc">Newest</option>
    </select>
  );
}
