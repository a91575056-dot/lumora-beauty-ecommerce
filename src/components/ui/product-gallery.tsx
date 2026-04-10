"use client";

import clsx from "clsx";
import Image from "next/image";
import { useState } from "react";

export default function ProductGallery({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="space-y-4">
      <div className="group relative aspect-[4/5] overflow-hidden rounded-[1.6rem] bg-white">
        <Image
          src={images[activeIndex]}
          alt={alt}
          fill
          className="object-cover transition duration-500 group-hover:scale-110"
          sizes="(max-width: 1024px) 100vw, 45vw"
        />
      </div>
      <div className="hide-scrollbar flex gap-3 overflow-x-auto">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={clsx(
              "relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border transition sm:h-24 sm:w-24",
              activeIndex === index
                ? "border-lumora-brown shadow-md"
                : "border-lumora-brown/10",
            )}
            aria-label={`View product image ${index + 1}`}
          >
            <Image
              src={image}
              alt={`${alt} thumbnail ${index + 1}`}
              fill
              className="object-cover"
              sizes="96px"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
