import ProductCard from "@/components/product/productCard";

interface BestDealsSectionProps {
  products: any[];
  title?: string;
  subcontent: string;
}

export default function BestDealsSection({
  products,
  title,
  subcontent,
}: BestDealsSectionProps) {
  return (
    <section className="py-10 pb-11 mb-4 bg-white">
      <div className="container-fluid mx-auto px-4 md:px-10">
        <div className="text-center mb-8">
          <h2 className="font-semibold md:text-[30px] text-[20px]">{title}</h2>
          <p className="text-gray-700 pt-6 pb-6">{subcontent}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map((p: any) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
