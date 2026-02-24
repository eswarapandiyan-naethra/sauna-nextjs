import { getProductBySlug } from "@/services/productService";
import { useCartStore } from "@/store/cartStore";
import Image from "next/image";
import AddToCartButton from "@/components/cart/AddToCartButton";
import Announcement from "@/components/ui/AnnouncementSection";
import ProductImageSlider from "@/components/product/ProductImageSlider";
import { images } from "@/types/product";
interface Props {
  params: { slug: string };
}

export default async function ProductPage({ params }: Props) {
  const product = await getProductBySlug(params.slug);
  if (!product) {
    return <div className="p-6 text-center">Product not found</div>;
  }

  return (
    <>
      {/* <Announcement />
    <Header /> */}
      <div className="container mx-auto container-max px-4 py-10">
        <nav className="text-sm text-gray-500 mb-4">
          <a className="hover:underline" href="/">
            Home
          </a>{" "}
          ›{" "}
          <a
            className="hover:underline"
            href={`/product-category/${product.categories?.[0]?.slug}`}
          >
            {product.categories?.[0]?.name}
          </a>{" "}
          › <span className="font-semibold">{product.name}</span>
        </nav>
        <div className="flex flex-wrap -mx-4">
          {/*Product Images */}
          <div className="w-full md:w-1/2 px-4 mb-8">
            <ProductImageSlider images={product.images} />
          </div>
          {/*Product Details */}
          <div className="w-full md:w-1/2 px-4">
            <div>
              <p className="text-green-600 font-sm mb-1 font-semibold">
                {product.stock_status}
              </p>
              <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-yellow-400">★</span> 4.5
                <span className="text-gray-600">(12 Reviews)</span>
              </div>
              <div className="flex items-center gap-4 mb-4">
                <span>From:</span>
                <div className="flex items-center gap-3 mt-3">
                  {/* Render WooCommerce price_html safely */}
                  {product.price_html && (
                    <span
                      className="text-2xl font-bold text-red-600"
                      dangerouslySetInnerHTML={{ __html: product.price_html }}
                    />
                  )}

                  {/* Regular price (if exists) */}
                  {product.regular_price && (
                    <span className="text-gray-400 line-through">
                      ${product.regular_price}
                    </span>
                  )}

                  {/* Example static discount badge */}
                  <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded font-semibold">
                    30% OFF
                  </span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-2">
                Starting at <span className="font-semibold">$267</span>/mo with{" "}
                <a
                  className="text-black font-semibold hover:underline"
                  href="#"
                >
                  affirm
                </a>{" "}
                | <span className="text-gray-400">(See if you qualify)</span>
              </p>
              <h2 className="font-semibold text-lg mb-2 pt-3">Description</h2>

              <div className="mb-6">
                {/* Render short description as HTML */}
                <div
                  className="prose mb-6"
                  dangerouslySetInnerHTML={{
                    __html: product.short_description,
                  }}
                />{" "}
              </div>
            </div>

            {/* Dimension --> */}
            <h2 className="font-semibold text-lg mb-3">Dimension</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Exterior --> */}
              <div className="border rounded p-4 exte">
                <h3 className="font-semibold mb-2">
                  <i className="fa-solid mr-3 fa-up-right-and-down-left-from-center"></i>{" "}
                  Exterior
                </h3>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>
                    Depth: <span className="font-semibold">1450 mm</span>
                  </p>
                  <p>
                    Height: <span className="font-semibold">2000 mm</span>
                  </p>
                  <p>
                    Width: <span className="font-semibold">1200 mm</span>
                  </p>
                </div>
              </div>
              {/* Interior --> */}
              <div className="border rounded p-4 exte">
                <h3 className="font-semibold mb-2">
                  <i className="fa-solid mr-3 fa-down-left-and-up-right-to-center"></i>{" "}
                  Interior
                </h3>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>
                    Depth: <span className="font-semibold">813 mm</span>
                  </p>
                  <p>
                    Height: <span className="font-semibold">1980 mm</span>
                  </p>
                  <p>
                    Width: <span className="font-semibold">1360 mm</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
