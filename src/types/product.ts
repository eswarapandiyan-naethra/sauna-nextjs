// export interface Product {
//   id: number;
//   name: string;
//   slug: string;
//   price: string;
//   regular_price: string;
//   sale_price: string;
//   description: string;
//   short_description: string;
//   date_created: string;
//   stock_status: string;
//   price_html: string;
//   type: string;
//   attributes: { id: number; name: string; options: string[] }[];
//   variations?: number[];
//   categories: { id: number; name: string; slug: string }[];
//   images: { src: string; alt: string }[];
// }
export interface images {
  id: number;
  src: string;
  alt: string;
}

export interface Product {
  id: number;
  slug: string;
  name: string;

  // Pricing (from GraphQL fragments)
  price?: string | null;
  regularPrice?: string | null;

  // Description fields (optional depending on query)
  description?: string | null;
  shortDescription?: string | null;

  // Image
  image?: {
    sourceUrl: string | null;
  } | null;

  // Categories
  productCategories?: {
    nodes: {
      name: string;
      slug: string;
    }[];
  };

  // For REST compatibility (optional)
  categories?: {
    id?: number;
    name: string;
    slug: string;
  }[];

  // For ProductCard compatibility (optional)
  images?: {
    src: string;
    alt?: string;
  }[];

  // Optional fields you may need later
  dateCreated?: string;
  stockStatus?: string;
  type?: string;
}
