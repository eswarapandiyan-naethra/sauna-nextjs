///src/app/page.tsx

import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Youtube, Twitter, Linkedin,Search,User,ShoppingCart } from "lucide-react";
import { getPageById } from "@/services/PageService";
import { getCategoriesByIds } from "@/services/categoryService";
import { wpClient } from "@/lib/wooClient";
import Header from "@/components/ui/Header";
import Announcement from "@/components/ui/AnnouncementSection";
import { getProducts } from "@/services/productService";
import ProductCard from "@/components/product/productCard";
export default async function Home() {

  const products = await getProducts();
  const page = await getPageById(70168);
  const acf = page.acf || {};
  const banner = acf.main_banner_section || {};
  const shopCats = acf.shop_by_categories?.categories || [];

  // Resolve banner image using wpClient instead of fetch
  let bannerImageUrl = "";
  if (banner["homepage-banner-image-url"]) {
    const { data: media } = await wpClient.get(
      `/media/${banner["homepage-banner-image-url"]}`
    );
    bannerImageUrl = media.source_url;
  }

  const categories = await getCategoriesByIds(shopCats);

  return (
    <>
      
      {/*Announcement Section */}
       <Announcement />
      {/* Header */}
      <header
        className="bg-cover bg-center"
        style={{
          backgroundImage: `url(${bannerImageUrl})`,
        }}
      >
       <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
      {/* Logo */}
      <div className="text-xl font-bold">
        <Link href="/">
          <Image
            src="/Sauna_Specialist_Logo_EN.png"
            alt="Sauna Specialist Logo"
            width={80}
            height={80}
            className="w-20 h-auto"
          />
        </Link>
      </div>

      {/* Navigation */}
      <nav className="space-x-6 hidden md:flex text-white">
        <Link className="hover:text-green-700" href="/product-category/saunas">Sauna</Link>
        <Link className="hover:text-green-700" href="/product-category/heater">Heater</Link>
        <Link className="hover:text-green-700" href="/product-category/accessories">Accessories</Link>
        <Link className="hover:text-green-700" href="/product-category/sauna-accessories">Sauna Parts</Link>
        <Link className="hover:text-green-700" href="/contact">Contact</Link>
      </nav>

      {/* Icons & Cart */}
      <div className="flex items-center space-x-4 text-white">
        <Link aria-label="Search" className="hover:text-gray-300" href="#">
          <Search size={20} />
        </Link>
        <Link aria-label="User" className="hover:text-gray-300" href="#">
          <User size={20} />
        </Link>
        <Link aria-label="Cart" className="hover:text-gray-300" href="#">
          <ShoppingCart size={20} />
        </Link>
        <button className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-600">
          Cart (0)
        </button>
      </div>
    </div>
      
        <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
          {/* Logo & Navigation */}
        </div>

        <div className="max-w-md mx-auto text-center text-white py-24">
          <h1 className="text-xl md:text-4xl font-bold mb-4">
            {banner["homepage-banner-title"]}
          </h1>
          <p className="mb-6">{banner["homepage-banner-sub-title"]}</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href={banner["homepage-banner-btn-shop-title-url"] || "#"}>
              <button className="bg-green-700 px-6 py-2 rounded hover:bg-green-600">
                {banner["homepage-banner-btn-shop-title"]}
              </button>
            </Link>
            <Link href={banner["homepage-banner-btn-heater-title-url"] || "#"}>
              <button className="bg-gray-800 px-6 py-2 rounded hover:bg-gray-700">
                {banner["homepage-banner-btn-heater-title"]}
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* Shop by Categories */}
      <section className="py-12">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold">
            Explore Our Sauna Categories
          </h2>
          <p>Find everything you need from handcrafted cabins to premium accessories</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {categories.map((cat) => (
            <Link key={cat.id} href={`/product-category/${cat.slug}`} className="relative group">
              <div className="bg-gradient-to-t from-black via-black/40 to-transparent overflow-hidden rounded shadow-lg">
                <Image
                  src={cat.image?.src || "/placeholder.png"}
                  alt={cat.name}
                  width={321}
                  height={400}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform"
                />
                <div className="absolute inset-0 bg-black/40 flex items-end p-4">
                  <h3 className="text-white font-semibold text-lg">{cat.name}</h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="py-10 bg-brand-light/40" id="best">
      <div className="w-full max-w-[1400px] mx-auto px-4">
        <div className="flex items-center justify-between gap-4 mb-6">
        <h3 className="text-xl md:text-2xl font-bold">Best Indoor &amp; Outdoor Saunas</h3>
           <div className="flex items-center gap-2">
          <button aria-label="Prev" className="h-10 w-10 grid place-items-center rounded-full bg-white text-slate-700 shadow-card ring-1 ring-slate-200 hover:bg-slate-50">
         
          </button>
             </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
             
                <article className="lg:col-span-1 relative overflow-hidden rounded-xl ring-1 ring-emerald-200/70 bg-slate-100">
                  <Image alt="Popular" 
                   className="absolute inset-0 h-full w-full object-cover" 
                    src="/best-indoor-outdoor-sauna-img.png" width={500} height={500} />
                     <div className="absolute inset-0 bg-black/30"></div>
                     <div className="relative p-6 sm:p-8 lg:p-10 text-white h-[320px] flex flex-col justify-end h-full">
                   <h4 className="text-3xl font-bold leading-tight">Our Most Popular &amp; Best‑Selling</h4>
                        <p className="mt-3 text-white/90 text-sm max-w-xs">Discover our premium selection of indoor and outdoor saunas, heaters, and accessories now</p>
                     </div>
                    </article>
            
                <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

                       {products.map((p) => (
                        <ProductCard key={p.id} product={p} />
                           ))}
             </div>
             </div>
      </div>
    </section>
    </>
  );
}
