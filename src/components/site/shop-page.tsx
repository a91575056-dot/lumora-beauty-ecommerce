"use client";

import { motion } from "framer-motion";
import { SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import ProductCard from "@/components/ui/product-card";
import QuickViewModal from "@/components/ui/quick-view-modal";
import SectionReveal from "@/components/ui/section-reveal";
import {
  categoryOptions,
  type Category,
  products,
  type Product,
  skinTypeOptions,
  type SkinType,
} from "@/lib/data";

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | Category>("All");
  const [selectedSkinType, setSelectedSkinType] = useState<SkinType>("All");
  const [maxPrice, setMaxPrice] = useState(90);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(
    () =>
      products.filter((product) => {
        const categoryMatch =
          selectedCategory === "All" || product.category === selectedCategory;
        const skinTypeMatch =
          selectedSkinType === "All" || product.skinTypes.includes(selectedSkinType);
        const priceMatch = product.price <= maxPrice;

        return categoryMatch && skinTypeMatch && priceMatch;
      }),
    [selectedCategory, selectedSkinType, maxPrice],
  );

  return (
    <div className="section-padding space-y-8">
      <SectionReveal className="relative overflow-hidden rounded-[2rem] border border-lumora-brown/10 bg-white/85 p-6 shadow-lg sm:p-8">
        <div className="absolute inset-0 bg-gradient-to-r from-lumora-rose/14 via-transparent to-lumora-nude/50" />
        <div className="relative">
          <p className="text-xs uppercase tracking-[0.2em] text-lumora-muted">LUMORA Shop</p>
          <h1 className="mt-2 font-display text-4xl leading-tight sm:text-5xl">
            Curated Glow Essentials
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-lumora-muted sm:text-base">
            Discover clinically crafted skincare and complexion-first makeup that delivers
            luminous, skin-respecting results.
          </p>
        </div>
      </SectionReveal>

      <SectionReveal className="soft-card space-y-5 rounded-[1.6rem] p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={16} />
          <p className="text-sm font-medium">Filters</p>
        </div>

        <div className="grid gap-4 md:grid-cols-[1fr_1fr]">
          <label className="space-y-2 text-sm">
            <span className="text-lumora-muted">Category</span>
            <select
              className="input-reset w-full text-sm"
              value={selectedCategory}
              onChange={(event) =>
                setSelectedCategory(event.target.value as "All" | Category)
              }
            >
              {categoryOptions.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2 text-sm">
            <span className="text-lumora-muted">Max Price (${maxPrice})</span>
            <input
              type="range"
              min={20}
              max={90}
              value={maxPrice}
              onChange={(event) => setMaxPrice(Number(event.target.value))}
              className="w-full accent-lumora-brown"
              aria-label="Filter by maximum price"
            />
          </label>
        </div>

        <div className="space-y-2">
          <p className="text-sm text-lumora-muted">Skin Type</p>
          <motion.div drag="x" dragConstraints={{ left: -120, right: 0 }} className="hide-scrollbar flex gap-2 overflow-x-auto pb-1">
            {skinTypeOptions.map((skinType) => (
              <button
                key={skinType}
                type="button"
                onClick={() => setSelectedSkinType(skinType)}
                className={`rounded-full border px-4 py-1.5 text-xs transition ${
                  selectedSkinType === skinType
                    ? "border-lumora-brown bg-lumora-brown text-lumora-white"
                    : "border-lumora-brown/20 bg-white text-lumora-muted hover:border-lumora-brown/45"
                }`}
              >
                {skinType}
              </button>
            ))}
          </motion.div>
        </div>
      </SectionReveal>

      <SectionReveal>
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-lumora-muted">
            Showing {filteredProducts.length} product
            {filteredProducts.length === 1 ? "" : "s"}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSelectedSkinType("All");
              setMaxPrice(90);
            }}
            className="text-xs text-lumora-muted transition hover:text-lumora-brown"
          >
            Reset filters
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              showQuickView
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>
      </SectionReveal>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
