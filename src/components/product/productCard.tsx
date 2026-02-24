import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "@/components/cart/AddToCartButton";
import { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
};

// Utility to clean price strings like "₹1,999" → "1999"
const cleanPrice = (value?: string | null): number | null => {
  if (!value) return null;
  const cleaned = value.replace(/[^0-9.]/g, "");
  const num = parseFloat(cleaned);
  return isNaN(num) ? null : num;
};

export default function ProductCard({ product }: ProductCardProps) {
  const image = product.image?.sourceUrl || "/placeholder.png";

  // Clean and convert all price values safely
  const price = cleanPrice(product.price);
  const regularPrice = cleanPrice(product.regularPrice);

  const category = product.productCategories?.nodes?.[0]?.name || "PRODUCT";

  return (
    <article className="bg-white rounded-xl overflow-hidden shadow-card ring-1 ring-slate-200 h-full flex flex-col">
      {/* Image */}
      <div className="relative bg-[#ececec]">
        <Image
          src={image}
          alt={product?.name || "Product image"}
          width={500}
          height={500}
          className="h-48 w-full object-contain p-4"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {product.dateCreated && (
            <span className="px-2 py-1 rounded-md text-[11px] font-semibold bg-slate-900 text-white">
              New Arrival
            </span>
          )}

          {regularPrice && price && regularPrice > price && (
            <span className="px-2 py-1 rounded-md text-[11px] font-semibold bg-emerald-100 text-emerald-700">
              -{Math.round(((regularPrice - price) / regularPrice) * 100)}%
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col">
        {/* Category */}
        <p className="text-[11px] tracking-wide text-slate-500 font-semibold uppercase">
          {category}
        </p>

        {/* Product Name */}
        <h4 className="mt-1 font-semibold leading-snug min-h-[3rem] flex items-start">
          {product.name}
        </h4>

        <div className="flex-1 flex flex-col justify-between">
          {/* Pricing */}
          <div className="mt-3">
            <div className="text-sm text-slate-600">From:</div>
            <div className="flex items-baseline gap-2">
              {price !== null && (
                <span className="text-lg font-bold text-emerald-700">
                  ${price.toFixed(2)}
                </span>
              )}

              {regularPrice !== null && (
                <span className="text-slate-400 line-through text-sm">
                  ${regularPrice.toFixed(2)}
                </span>
              )}
            </div>

            <p className="mt-1 text-xs text-slate-500">
              Starting at $195/mo with{" "}
              <span className="font-semibold">affirm</span>
            </p>
          </div>

          {/* Add to Cart */}
          {price !== null && (
            <div className="mt-4">
              <AddToCartButton
                id={product.id}
                name={product.name}
                price={price}
                image={image}
              />
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
