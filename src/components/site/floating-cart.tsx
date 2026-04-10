"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import Image from "next/image";
import { useCart } from "@/lib/cart-context";
import { currency } from "@/lib/format";

export default function FloatingCart() {
  const {
    lines,
    totalItems,
    subtotal,
    isCartOpen,
    pulseKey,
    recentlyAdded,
    setCartOpen,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  return (
    <>
      <motion.button
        key={pulseKey}
        type="button"
        onClick={() => setCartOpen(true)}
        initial={{ scale: 1 }}
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 0.36 }}
        className="lux-shadow fixed bottom-24 right-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-lumora-brown text-lumora-white md:bottom-8 md:right-8"
        aria-label="Open cart"
      >
        <ShoppingBag size={22} />
        {totalItems > 0 ? (
          <span className="absolute -right-1 -top-1 inline-flex min-h-6 min-w-6 items-center justify-center rounded-full bg-lumora-rose px-1 text-[0.7rem] font-semibold text-lumora-brown">
            {totalItems}
          </span>
        ) : null}
      </motion.button>

      <AnimatePresence>
        {recentlyAdded ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-40 right-4 z-40 max-w-xs rounded-2xl border border-lumora-brown/10 bg-white px-4 py-3 text-sm text-lumora-brown shadow-xl md:bottom-24 md:right-8"
          >
            <p className="font-medium">Added to cart</p>
            <p className="text-xs text-lumora-muted">{recentlyAdded.name}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {isCartOpen ? (
          <>
            <motion.button
              type="button"
              onClick={() => setCartOpen(false)}
              className="fixed inset-0 z-[70] bg-lumora-brown/40 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              aria-label="Close cart drawer"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="fixed right-0 top-0 z-[80] flex h-full w-full max-w-md flex-col border-l border-lumora-brown/10 bg-[#fffdfa]"
              aria-label="Shopping cart"
            >
              <header className="flex items-center justify-between border-b border-lumora-brown/10 px-5 py-4">
                <div>
                  <p className="font-display text-xl">Your Cart</p>
                  <p className="text-xs text-lumora-muted">
                    {totalItems} item{totalItems === 1 ? "" : "s"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  className="rounded-full border border-lumora-brown/15 p-2 text-lumora-brown"
                  aria-label="Close cart"
                >
                  <X size={18} />
                </button>
              </header>

              {lines.length > 0 ? (
                <div className="hide-scrollbar flex-1 overflow-y-auto px-5 py-4">
                  <ul className="space-y-4">
                    {lines.map((line) => (
                      <li
                        key={line.product.id}
                        className="flex gap-3 rounded-2xl border border-lumora-brown/10 bg-white p-3"
                      >
                        <div className="relative h-20 w-20 overflow-hidden rounded-xl">
                          <Image
                            src={line.product.heroImage}
                            alt={line.product.name}
                            fill
                            className="object-cover"
                            sizes="80px"
                          />
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <p className="truncate text-sm font-medium">{line.product.name}</p>
                          <p className="text-xs text-lumora-muted">{currency(line.product.price)}</p>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="inline-flex items-center gap-2 rounded-full border border-lumora-brown/15 px-2 py-1 text-xs">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(line.product.id, line.quantity - 1)
                                }
                                aria-label={`Decrease quantity of ${line.product.name}`}
                              >
                                <Minus size={12} />
                              </button>
                              <span>{line.quantity}</span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(line.product.id, line.quantity + 1)
                                }
                                aria-label={`Increase quantity of ${line.product.name}`}
                              >
                                <Plus size={12} />
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(line.product.id)}
                              className="rounded-full p-1 text-lumora-muted transition hover:text-lumora-brown"
                              aria-label={`Remove ${line.product.name}`}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="grid flex-1 place-items-center px-5 text-center">
                  <div className="space-y-2">
                    <p className="font-display text-2xl">Your cart is empty</p>
                    <p className="text-sm text-lumora-muted">
                      Add a few glow essentials to start your ritual.
                    </p>
                  </div>
                </div>
              )}

              <footer className="space-y-4 border-t border-lumora-brown/10 px-5 py-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-lumora-muted">Subtotal</p>
                  <p className="font-semibold">{currency(subtotal)}</p>
                </div>
                <button
                  type="button"
                  className="btn-sheen w-full rounded-2xl bg-lumora-brown px-4 py-3 text-sm font-semibold text-lumora-white transition hover:-translate-y-0.5"
                >
                  Secure Checkout
                </button>
                {lines.length > 0 ? (
                  <button
                    type="button"
                    onClick={clearCart}
                    className="w-full text-xs text-lumora-muted transition hover:text-lumora-brown"
                  >
                    Clear cart
                  </button>
                ) : null}
              </footer>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}
