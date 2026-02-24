import CategoryCard from "@/components/product/categoryCard";

interface ShopByCategoriesSectionProps {
  categories: any[];
}

export default function ShopByCategoriesSection({
  categories,
}: ShopByCategoriesSectionProps) {
  return (
    <section className="categories-section py-16 bg-white">
      <div className="w-full max-w-[1440px] mx-auto px-4 md:px-10">
        <div className="text-center mb-12">
          <h2 className="md:text-[30px] text-[20px] font-semibold text-gray-900 mb-4">
            Explore Our Sauna Categories
          </h2>
          <p className="text-lg text-gray-600">
            Find everything you need from handcrafted cabins to premium
            accessories
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat: any) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </div>
    </section>
  );
}
