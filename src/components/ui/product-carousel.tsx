"use client";

import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Product } from "@/lib/data";
import ProductCard from "@/components/ui/product-card";

export default function ProductCarousel({ products }: { products: Product[] }) {
  return (
    <Swiper
      modules={[Pagination, Autoplay]}
      className="!overflow-visible"
      spaceBetween={14}
      slidesPerView={1.12}
      autoplay={{ delay: 3200, disableOnInteraction: false }}
      pagination={{ clickable: true, dynamicBullets: true }}
      breakpoints={{
        640: { slidesPerView: 1.75, spaceBetween: 16 },
        900: { slidesPerView: 2.4, spaceBetween: 18 },
        1180: { slidesPerView: 3, spaceBetween: 20 },
      }}
    >
      {products.map((product, index) => (
        <SwiperSlide key={product.id}>
          <div className="pb-10">
            <ProductCard product={product} priority={index < 2} />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
