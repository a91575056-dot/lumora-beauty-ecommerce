"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import { Eye, ShoppingBag, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart-context";
import type { Product } from "@/lib/data";
import { currency } from "@/lib/format";

type ProductCardProps = {
  product: Product;
  onQuickView?: (product: Product) => void;
  showQuickView?: boolean;
  priority?: boolean;
};

export default function ProductCard({
  product,
  onQuickView,
  showQuickView = false,
  priority = false,
}: ProductCardProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) {
      return;
    }

    const timeout = window.setTimeout(() => {
      setAdded(false);
    }, 1200);

    return () => window.clearTimeout(timeout);
  }, [added]);

  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className="soft-card group overflow-hidden border border-lumora-brown/10"
    >
      <Link href={`/product/${product.slug}`} className="relative block aspect-[4/5] overflow-hidden">
        <Image
          src={product.heroImage}
          alt={product.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          loading={priority ? "eager" : "lazy"}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-lumora-brown/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        {product.badge ? (
          <span className="absolute left-3 top-3 rounded-full bg-lumora-brown px-2.5 py-1 text-[0.64rem] font-semibold uppercase tracking-[0.15em] text-lumora-white">
            {product.badge}
          </span>
        ) : null}
      </Link>

      <div className="space-y-3 p-4">
        <div>
          <p className="text-xs uppercase tracking-[0.15em] text-lumora-muted">
            {product.category}
          </p>
          <Link
            href={`/product/${product.slug}`}
            className="mt-1 block font-display text-xl leading-tight hover:text-lumora-muted"
          >
            {product.name}
          </Link>
          <p className="line-clamp-2 text-sm text-lumora-muted">{product.subtitle}</p>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">{currency(product.price)}</span>
          <span className="inline-flex items-center gap-1 text-lumora-muted">
            <Star size={13} className="fill-lumora-rose text-lumora-rose" />
            {product.rating} ({product.reviewCount})
          </span>
        </div>

        <div className={clsx("grid gap-2", showQuickView ? "grid-cols-2" : "grid-cols-1")}>
          {showQuickView ? (
            <button
              type="button"
              onClick={() => onQuickView?.(product)}
              className="inline-flex items-center justify-center gap-1 rounded-xl border border-lumora-brown/20 bg-white px-3 py-2 text-xs font-medium transition hover:bg-lumora-nude"
            >
              <Eye size={14} />
              Quick View
            </button>
          ) : null}

          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              addItem(product, 1);
              setAdded(true);
            }}
            className={clsx(
              "btn-sheen inline-flex items-center justify-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold transition",
              added
                ? "bg-lumora-rose text-lumora-brown"
                : "bg-lumora-brown text-lumora-white hover:-translate-y-0.5",
            )}
          >
            <ShoppingBag size={14} />
            {added ? "Added" : "Add to Cart"}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
