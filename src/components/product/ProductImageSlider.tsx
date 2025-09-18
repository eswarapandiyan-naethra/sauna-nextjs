"use client";

import { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs, Zoom, Autoplay } from "swiper/modules";

interface ProductImage {
  id?: number;   // make optional
  src: string;
  alt: string;
}

interface Props {
  images: ProductImage[];
}

export default function ProductImageSlider({ images }: Props) {
  const [thumbsSwiper, setThumbsSwiper] = useState<any>(null);

  return (
    <div className="w-full">
      {/* Main Slider */}
      <Swiper
        modules={[Navigation, Thumbs, Zoom, Autoplay]}
        spaceBetween={10}
        navigation
        zoom
        autoplay={{ delay: 4000 }}
        thumbs={{ swiper: thumbsSwiper }}
        className="rounded-xl border border-gray-200"
      >
        {images.map((img) => (
          <SwiperSlide key={img.id}>
            <div className="swiper-zoom-container">
              <Image
                src={img.src}
                alt={img.alt || "Product Image"}
                width={800}
                height={800}
                className="object-contain w-full h-full"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Thumbnails */}
      <Swiper
        onSwiper={setThumbsSwiper}
        modules={[Thumbs]}
        spaceBetween={8}
        slidesPerView={5}
        watchSlidesProgress
        className="mt-4"
      >
        {images.map((img) => (
          <SwiperSlide key={`thumb-${img.id}`}>
            <div className="border rounded-lg overflow-hidden cursor-pointer">
              <Image
                src={img.src}
                alt={img.alt || "Product Thumbnail"}
                width={120}
                height={120}
                className="object-cover w-full h-full"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
