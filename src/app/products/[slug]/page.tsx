import { getProductBySlug } from "@/services/productService";
import { useCartStore } from "@/store/cartStore";
import Image from "next/image";
import AddToCartButton from "@/components/cart/AddToCartButton";
interface Props {
  params: { slug: string };
}

export default async function ProductsPage({ params }: Props) {
  const product = await getProductBySlug(params.slug);

  if (!product) {
    return <div className="p-6 text-center">Product not found</div>;
  }

  return (
    <div className="max-w-5xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Product Image */}
      <div>
        <Image
          src={product.images[0]?.src || "/placeholder.png"}
          alt={product.images[0]?.alt || product.name}
          width={500}
          height={500}
          className="rounded-xl shadow"
        />
      </div>

      {/* Product Details */}
      <div>
        <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
        <p className="text-xl text-green-600 font-semibold mb-4">
          ${product.price}
        </p>
        <div
          className="prose mb-6"
          dangerouslySetInnerHTML={{ __html: product.short_description }}
        />

        {/* Client Component for Add to Cart */}
        <AddToCartButton
          id={product.id}
          name={product.name}
          price={parseFloat(product.price)}
          image={product.images[0]?.src}
        />
      </div>
    </div>
  );
}


