"use client";

import { motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart-context";
import type { Product } from "@/lib/data";
import { currency } from "@/lib/format";

export default function ProductPurchasePanel({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  useEffect(() => {
    if (!added) {
      return;
    }

    const timeout = window.setTimeout(() => setAdded(false), 1200);
    return () => window.clearTimeout(timeout);
  }, [added]);

  return (
    <div className="soft-card space-y-5 rounded-[1.6rem] p-5 sm:p-7">
      <div className="space-y-1">
        <p className="text-xs uppercase tracking-[0.2em] text-lumora-muted">{product.category}</p>
        <h1 className="font-display text-4xl leading-tight">{product.name}</h1>
        <p className="text-sm text-lumora-muted">{product.subtitle}</p>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-2xl font-semibold">{currency(product.price)}</p>
        <p className="inline-flex items-center gap-1 text-sm text-lumora-muted">
          <Star size={14} className="fill-lumora-rose text-lumora-rose" />
          {product.rating} ({product.reviewCount} reviews)
        </p>
      </div>

      <p className="text-sm leading-relaxed text-lumora-muted">{product.description}</p>

      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.18em] text-lumora-muted">Key Ingredients</p>
        <div className="flex flex-wrap gap-2">
          {product.ingredients.map((ingredient) => (
            <span
              key={ingredient}
              className="rounded-full border border-lumora-brown/15 bg-white px-2.5 py-1 text-[0.7rem]"
            >
              {ingredient}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="inline-flex items-center rounded-xl border border-lumora-brown/15 bg-white px-3 py-2">
          <button
            type="button"
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            className="p-1"
            aria-label="Decrease quantity"
          >
            <Minus size={14} />
          </button>
          <span className="min-w-8 text-center text-sm">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((value) => value + 1)}
            className="p-1"
            aria-label="Increase quantity"
          >
            <Plus size={14} />
          </button>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            addItem(product, quantity);
            setAdded(true);
          }}
          className={`btn-sheen inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
            added
              ? "bg-lumora-rose text-lumora-brown"
              : "bg-lumora-brown text-lumora-white hover:-translate-y-0.5"
          }`}
        >
          <ShoppingBag size={15} />
          {added ? "Added to Cart" : "Add to Cart"}
        </motion.button>
      </div>
    </div>
  );
}
