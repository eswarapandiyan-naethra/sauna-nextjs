import { getCategoryBySlug, getProductsByCategory } from "@/services/categoryService";
import { Product } from "@/types/product";
import Announcement from "@/components/ui/AnnouncementSection";
import Header from "@/components/ui/Header";
import ProductCard from "@/components/product/productCard";

interface Props {
  params: { slug: string };
}

export default async function ProductCategoryPage({ params }: Props) {
  const { slug } = params;

  const category = await getCategoryBySlug(slug);
  if (!category) {
    return (
      <div className="text-center py-20 text-red-600">
        Category not found
      </div>
    );
  }

  const products: Product[] = await getProductsByCategory(category.id);

  return (
    <div className="font-display text-slate-800 antialiased bg-white">
      <Announcement />
      <Header />

      <section className="py-10">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center">
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold">
              Premium Collections
            </span>
            <h2 className="mt-3 text-2xl md:text-3xl font-bold tracking-tight">
              Our {category.name.toUpperCase()} COLLECTIONS
            </h2>
            
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {products.length === 0 ? (
              <p className="col-span-full text-center text-slate-500">
                No products found in this category.
              </p>
            ) : (
              products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
