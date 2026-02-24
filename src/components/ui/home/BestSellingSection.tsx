
"use client";

import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { Product } from "@/types/product";
import ProductCard from "@/components/product/productCard";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";

interface BestSellingSectionProps {
  products: Product[];
  title: string;
  bannerTitle: string;
  subcontent: string;
  bannerUrl: string;
}

export default function BestSellingSection({
  products,
  title,
  bannerTitle,
  subcontent,
  bannerUrl,
}: BestSellingSectionProps) {
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  return (
    <section className="w-full bg-[#d6e7e1] py-16">
      <div className="mx-auto px-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[22px] md:text-[30px] text-green-700 font-semibold leading-snug max-w-[70%]">
            {title}
          </h2>

          <div className="flex items-center gap-2 shrink-0">
            <button
              ref={prevRef}
              aria-label="Previous"
              className="flex justify-center items-center w-10 h-10 rounded-full bg-white hover:bg-green-100 transition"
            >
              <ArrowLeft className="h-5 w-5 text-green-800" />
            </button>
            <button
              ref={nextRef}
              aria-label="Next"
              className="flex justify-center items-center w-10 h-10 rounded-full bg-green-700 hover:bg-green-800 transition"
            >
              <ArrowRight className="h-5 w-5 text-white" />
            </button>
          </div>
        </div>
      </div>
      <div className="container-fluid mx-auto px-4 md:px-10 flex flex-col lg:flex-row gap-8 items-stretch">
        {/* ================= LEFT SECTION ================= */}

        <div className="flex flex-col justify-between w-full lg:w-1/4">
          {/* Title + Arrows */}

          {/* Banner Image + Text */}
          <article className="relative overflow-hidden rounded-xl ring-1 ring-emerald-200/70 h-full">
            <Image
              alt="Popular Banner"
              src={bannerUrl}
              width={600}
              height={600}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30" />
            <div className="relative p-6 text-white h-full flex flex-col justify-end">
              <h4 className="text-[28px] md:text-[36px] leading-tight font-bold">
                {bannerTitle}
              </h4>
              <p className="mt-3 text-white/90 text-sm max-w-xs">
                {subcontent}
              </p>
            </div>
          </article>
        </div>

        {/* ================= RIGHT SECTION ================= */}
        <div className="w-full lg:w-3/4 flex items-stretch">
          <Swiper
            modules={[Navigation]}
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            onBeforeInit={(swiper) => {
              const navigation = swiper.params.navigation;
              if (navigation && typeof navigation !== "boolean") {
                navigation.prevEl = prevRef.current;
                navigation.nextEl = nextRef.current;
              }
            }}
            onInit={(swiper) => swiper.navigation?.update()}
            className="mySwiper w-full"
          >
            {products.map((product) => (
              <SwiperSlide key={product.id} className="flex h-full">
                <ProductCard product={product} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

// "use client";

// import { useRef } from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/navigation";
// import Image from "next/image";
// import { Product } from "@/types/product";
// import { ArrowLeft, ArrowRight } from "lucide-react";
// import ProductCard from "@/components/product/productCard";


// interface BestSellingSectionProps {
//   products: Product[];
//   title?: string;
//   bannerTitle?: string;
//   subcontent?: string;
//   bannerUrl?: string;
//   showArrows?: boolean;
// }

// export default function BestSellingSection({
//   products,
//   title,
//   bannerTitle,
//   subcontent,
//   bannerUrl,
//   showArrows = true,
// }: BestSellingSectionProps) {
//   const prevRef = useRef<HTMLButtonElement | null>(null);
//   const nextRef = useRef<HTMLButtonElement | null>(null);

//   return (
//     <section className="w-full bg-[#d6e7e1] pt-20 pb-16 relative" id="best">
//       <div className="w-full max-w-[1440px] mx-auto px-4 md:px-10 flex flex-wrap">
//         {/* ========== Section Title ========== */}
//         {title && (
//           <h2 className="text-[20px] md:text-[30px] lg:w-[800px] absolute top-[56px] text-green-700 font-semibold flex-wrap line-clamp-1">
//             {title}
//           </h2>
//         )}

//         {/* ========== LEFT COLUMN (Banner) ========== */}
//         <div className="w-full lg:w-1/4">
//           <article className="relative overflow-hidden rounded-xl ring-1 ring-emerald-200/70 h-[320px] lg:h-[480px]">
//             {bannerUrl && (
//               <Image
//                 alt="Best Selling Banner"
//                 src={bannerUrl}
//                 width={600}
//                 height={600}
//                 className="absolute inset-0 h-full w-full object-cover"
//               />
//             )}
//             <div className="absolute inset-0 bg-black/30"></div>
//             <div className="relative p-6 sm:p-8 text-white h-full flex flex-col justify-end">
//               {bannerTitle && (
//                 <h4 className="text-[30px] md:text-[48px] leading-tight font-anton">
//                   {bannerTitle}
//                 </h4>
//               )}
//               {subcontent && (
//                 <p className="mt-3 text-white/90 text-sm max-w-xs pb-2">
//                   {subcontent}
//                 </p>
//               )}
//             </div>
//           </article>
//         </div>

//         {/* ========== RIGHT COLUMN (Swiper) ========== */}
//         <div className="w-full lg:w-3/4 mt-10 lg:mt-0">
//           {/* Buttons aligned top right like PHP version */}
//           {showArrows && (
//             <div className="flex justify-end items-center mb-5 gap-4">
//               <button
//                 ref={prevRef}
//                 className="swiper-button-prev flex justify-center items-center w-10 h-10 rounded-full bg-[#FAFAFA] transition-all duration-500"
//               >
//                 <ArrowLeft className="text-gray-500" size={20} />
//               </button>
//               <button
//                 ref={nextRef}
//                 className="swiper-button-next flex justify-center items-center w-10 h-10 rounded-full bg-[#3B5B30] transition-all duration-500"
//               >
//                 <ArrowRight className="text-white" size={20} />
//               </button>
//             </div>
//           )}

//           {/* Swiper Section */}
//           <div className="mt_10">
//             <div className="mx-auto max-w-7xl pl-0 lg:pl-[30px] pr-[5px]">
//               <Swiper
//                 modules={[Navigation]}
//                 spaceBetween={24}
//                 slidesPerView={1}
//                 breakpoints={{
//                   640: { slidesPerView: 2 },
//                   1024: { slidesPerView: 3 },
//                 }}
//                 navigation={{
//                   prevEl: prevRef.current,
//                   nextEl: nextRef.current,
//                 }}
//                 onBeforeInit={(swiper) => {
//                   if (
//                     swiper.params.navigation &&
//                     typeof swiper.params.navigation !== "boolean"
//                   ) {
//                     swiper.params.navigation.prevEl = prevRef.current;
//                     swiper.params.navigation.nextEl = nextRef.current;
//                   }
//                 }}
//                 onInit={(swiper) => swiper.navigation.update()}
//                 className="mySwiper"
//               >
//                 {products.map((product) => (
//                   <SwiperSlide key={product.id}>
//                     <ProductCard product={product} />
//                   </SwiperSlide>
//                 ))}
//               </Swiper>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

