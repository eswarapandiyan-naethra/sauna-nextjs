import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const image =
    product.images?.[0]?.src || "/placeholder.png"; // fallback image if none
  const price = product.price ? parseFloat(product.price).toFixed(2) : null;
  const regularPrice = product.regular_price
    ? parseFloat(product.regular_price).toFixed(2)
    : null;

  return (
    <article className="bg-white rounded-xl overflow-hidden shadow-card ring-1 ring-slate-200">
      <div className="relative bg-[#ececec]">
        <Image
          src={image}
          alt={product.name}
          width={500}
          height={500}
          className="h-48 w-full object-contain p-4"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          {product.date_created && (
            <span className="px-2 py-1 rounded-md text-[11px] font-semibold bg-slate-900 text-white">
              New Arrival
            </span>
          )}
          {regularPrice && price && parseFloat(regularPrice) > parseFloat(price) && (
            <span className="px-2 py-1 rounded-md text-[11px] font-semibold bg-emerald-100 text-emerald-700">
              -
              {Math.round(
                ((parseFloat(regularPrice) - parseFloat(price)) /
                  parseFloat(regularPrice)) *
                  100
              )}
              %
            </span>
          )}
        </div>
      </div>
      <div className="p-4">
        <p className="text-[11px] tracking-wide text-slate-500 font-semibold uppercase">
          {product.categories?.[0]?.name || "PRODUCT"}
        </p>
        <h4 className="mt-1 font-semibold leading-snug">{product.name}</h4>

        <div className="mt-3 text-sm text-slate-600">From:</div>
        <div className="flex items-baseline gap-2">
          {price && (
            <span className="text-lg font-bold text-emerald-700">
              ${price}
            </span>
          )}
          {regularPrice && (
            <span className="text-slate-400 line-through text-sm">
              ${regularPrice}
            </span>
          )}
        </div>

        <p className="mt-1 text-xs text-slate-500">
          Starting at $195/mo with{" "}
          <span className="font-semibold">affirm</span>
        </p>

        <Link
          href={`/product/${product.slug}`}
          className="mt-4 inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-md bg-emerald-700 text-white hover:bg-emerald-800"
        >
          CUSTOMIZE SAUNA
        </Link>
      </div>
    </article>
  );
}
