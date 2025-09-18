import Image from "next/image";
import { getProducts } from "@/services/productService";
import Link from "next/link";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="max-w-7xl mx-auto py-12 px-4">
      <h1 className="text-2xl md:text-3xl font-bold mb-8">Our Products</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((p) => (
          <div
            key={p.id}
            className="border rounded-lg shadow hover:shadow-lg transition p-4 flex flex-col"
          >
            {/* Product Image */}
            {p.images?.[0]?.src ? (
              <Image
                src={p.images[0].src}
                alt={p.name}
                width={400}
                height={400}
                className="w-full h-64 object-cover rounded mb-4"
              />
            ) : (
              <div className="w-full h-64 bg-gray-200 flex items-center justify-center mb-4">
                <span className="text-gray-500">No Image</span>
              </div>
            )}

            {/* Product Info */}
            <h2 className="text-lg font-semibold mb-2 line-clamp-2">
              <Link href={`/product/${p.slug}`}>{p.name}</Link>
            </h2>
            <p className="text-green-700 font-bold mb-4">${p.price}</p>

            {/* Add to Cart */}
            <button
              className="mt-auto bg-green-700 text-white px-4 py-2 rounded hover:bg-green-600 transition"
              
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
