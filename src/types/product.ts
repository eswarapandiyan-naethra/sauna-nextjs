export interface Product {
  id: number;
  name: string;
  slug: string;
  price: string;
  regular_price: string;
  sale_price: string;
  description: string;
  short_description: string;
  date_created: string;
  stock_status: string;
  price_html: string;
  type: string;
  attributes: { id: number; name: string; options: string[] }[];
  variations?: number[];
  categories: { id: number; name: string; slug: string }[];
  images: { src: string; alt: string }[];
}
export interface images {
  id: number;
  src: string;
  alt: string;
}
