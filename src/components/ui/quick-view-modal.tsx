"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, Star, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import type { Product } from "@/lib/data";
import { currency } from "@/lib/format";

export default function QuickViewModal({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <AnimatePresence>
      {product ? (
        <>
          <motion.button
            type="button"
            className="fixed inset-0 z-[60] bg-lumora-brown/45 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-label="Close quick view"
          />
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="fixed inset-x-4 top-1/2 z-[70] mx-auto grid w-auto max-w-3xl -translate-y-1/2 overflow-hidden rounded-[1.5rem] border border-lumora-brown/10 bg-[#fffdfa] shadow-2xl sm:inset-x-6 md:grid-cols-[1.1fr_1fr]"
            role="dialog"
            aria-modal="true"
            aria-label="Quick product view"
          >
            <div className="relative min-h-[290px]">
              <Image
                src={product.heroImage}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 45vw"
              />
            </div>

            <div className="space-y-4 p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-lumora-muted">
                    {product.category}
                  </p>
                  <h3 className="font-display text-2xl leading-tight">{product.name}</h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-lumora-brown/15 p-2"
                  aria-label="Close quick view"
                >
                  <X size={16} />
                </button>
              </div>

              <p className="text-sm text-lumora-muted">{product.description}</p>

              <div className="flex items-center justify-between text-sm">
                <p className="font-semibold">{currency(product.price)}</p>
                <p className="inline-flex items-center gap-1 text-lumora-muted">
                  <Star size={13} className="fill-lumora-rose text-lumora-rose" />
                  {product.rating} ({product.reviewCount})
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {product.ingredients.slice(0, 3).map((ingredient) => (
                  <span
                    key={ingredient}
                    className="rounded-full border border-lumora-brown/15 bg-white px-2.5 py-1 text-[0.68rem] text-lumora-muted"
                  >
                    {ingredient}
                  </span>
                ))}
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => {
                    addItem(product, 1);
                    setAdded(true);
                    window.setTimeout(() => setAdded(false), 1000);
                  }}
                  className="btn-sheen inline-flex items-center justify-center gap-1 rounded-xl bg-lumora-brown px-4 py-2.5 text-sm font-semibold text-lumora-white transition hover:-translate-y-0.5"
                >
                  <ShoppingBag size={14} />
                  {added ? "Added" : "Add to Cart"}
                </button>
                <Link
                  href={`/product/${product.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center justify-center rounded-xl border border-lumora-brown/20 bg-white px-4 py-2.5 text-sm font-medium text-lumora-brown transition hover:bg-lumora-nude"
                >
                  View Product
                </Link>
              </div>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
