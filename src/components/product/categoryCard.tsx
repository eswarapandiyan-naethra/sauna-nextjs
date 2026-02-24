import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type Category = {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image?: { sourceUrl?: string } | null;
  // uri?: string;
};

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const rawDescription =
    typeof category.description === "string" ? category.description : "";
  const plainDescription = rawDescription
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return (
    <Link
      key={category.id}
      href={`/product-category/${category.slug}`}
      className="group relative overflow-hidden bg-slate-100 shadow-card mx-auto"
    >
      <div className="relative overflow-hidden rounded shadow-lg bg-slate-100">
        <Image
          src={category.image?.sourceUrl || "/placeholder.png"}
          alt={category.name}
          width={321}
          height={400}
          className="h-[250px] md:h-[400px] w-[321px] object-cover group-hover:scale-105 transition"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/100 to-transparent" />

        {/* Hover content */}
        <div className="absolute inset-0 flex flex-col justify-end pb-10 px-4 opacity-0 group-hover:opacity-100 transition duration-500">
          <h3 className="text-white text-[18px] font-semibold mb-2 underline flex justify-between">
            {category.name}
          </h3>
          <p className="text-white text-[14px] opacity-80">
            {plainDescription || `Explore ${category.name}`}
          </p>
        </div>

        {/* Default footer label */}
        <div className="text-[14px] md:text-[18px] opacity-100 group-hover:opacity-0 uppercase absolute bottom-0 left-0 right-0 p-3 pb-5 text-white text-sm font-semibold flex justify-between">
          {category.name}
          <ArrowRight className="w-5" />
        </div>
      </div>
    </Link>
  );
}
