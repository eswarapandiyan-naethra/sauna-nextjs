"use client";

import { useEffect, useMemo, useRef } from "react";
import ProductCard from "@/components/product/productCard";
import { Product } from "@/types/product";
import {
  ArrowBigLeft,
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface BestSellingCarouselProps {
  products: Product[];
  slidesPerView?: number; // defaults to 3
  autoplay?: boolean; // defaults to false
  autoplaySpeedMs?: number; // defaults to 3000
  showArrows?: boolean; // defaults to true
}

export default function BestSellingCarousel({
  products,
  slidesPerView = 3,
  autoplay = false,
  autoplaySpeedMs = 3000,
  showArrows = true,
}: BestSellingCarouselProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const clampedSlides = useMemo(() => {
    if (!slidesPerView || slidesPerView < 1) return 1;
    if (slidesPerView > 4) return 4; // reasonable upper bound for layout
    return slidesPerView;
  }, [slidesPerView]);

  const itemWidthPercent = 100 / clampedSlides;

  const scrollByOne = (direction: 1 | -1) => {
    const container = containerRef.current;
    if (!container) return;
    const slideWidth = container.clientWidth / clampedSlides;
    container.scrollBy({ left: direction * slideWidth, behavior: "smooth" });
  };

  useEffect(() => {
    if (!autoplay) return;
    const container = containerRef.current;
    if (!container) return;

    const id = window.setInterval(() => {
      const maxScrollLeft = container.scrollWidth - container.clientWidth;
      if (container.scrollLeft >= maxScrollLeft - 5) {
        container.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        scrollByOne(1);
      }
    }, Math.max(1000, autoplaySpeedMs));

    return () => window.clearInterval(id);
  }, [autoplay, autoplaySpeedMs, clampedSlides]);

  return (
    <div className="relative">
      {showArrows && (
        <div className="absolute -top-14 right-0 flex items-center gap-4">
          <button
            aria-label="Prev"
            onClick={() => scrollByOne(-1)}
            className="group flex justify-center items-center w-10 h-10 transition-all duration-500 rounded-full bg-[#FAFAFA] ring-1 ring-slate-200"
          >
            <ArrowLeft className="h-5 w-5 text-slate-600" />
          </button>
          <button
            aria-label="Next"
            onClick={() => scrollByOne(1)}
            className="group flex justify-center items-center w-10 h-10 transition-all duration-500 rounded-full bg-[#3B5B30]"
          >
            <ArrowRight className="h-5 w-5 text-white" />
          </button>
        </div>
      )}

      <div
        ref={containerRef}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2"
        style={{ scrollPaddingInline: 16 }}
      >
        {products.map((p) => (
          <div
            key={p.id}
            className="snap-start shrink-0"
            style={{
              width: `${itemWidthPercent}%`,
              minWidth: `${itemWidthPercent}%`,
            }}
          >
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </div>
  );
}
