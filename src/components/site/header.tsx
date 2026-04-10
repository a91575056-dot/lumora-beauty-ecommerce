"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setOpen] = useState(false);
  const { totalItems, setCartOpen } = useCart();

  const isActive = (href: string) => {
    if (href === "/shop") {
      return pathname === "/shop" || pathname.startsWith("/product/");
    }

    return pathname === href;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-lumora-brown/10 bg-white/72 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between px-4 py-3 sm:px-6 lg:px-10">
        <Link href="/" className="group flex items-center gap-2" aria-label="LUMORA Beauty Home">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-lumora-brown text-lumora-white">
            <Sparkles size={17} />
          </span>
          <div className="leading-none">
            <p className="font-display text-[1.12rem] tracking-wide">LUMORA</p>
            <p className="text-[0.64rem] uppercase tracking-[0.22em] text-lumora-muted">
              Glow Beyond Limits
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm transition-colors ${
                isActive(item.href)
                  ? "font-medium text-lumora-brown"
                  : "text-lumora-muted hover:text-lumora-brown"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-lumora-brown/15 bg-white/70 text-lumora-brown transition hover:scale-105 hover:bg-white"
            aria-label="Open cart"
          >
            <ShoppingBag size={18} />
            {totalItems > 0 ? (
              <span className="absolute -right-1 -top-1 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-lumora-rose px-1 text-[0.66rem] font-semibold text-lumora-brown">
                {totalItems}
              </span>
            ) : null}
          </button>

          <button
            type="button"
            onClick={() => setOpen((state) => !state)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-lumora-brown/15 bg-white/70 text-lumora-brown md:hidden"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen ? (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="border-t border-lumora-brown/10 bg-white/95 px-4 py-4 md:hidden"
          >
            <div className="mx-auto flex max-w-[1280px] flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-3 py-2 text-sm transition ${
                    isActive(item.href)
                      ? "bg-lumora-rose/25 font-medium text-lumora-brown"
                      : "text-lumora-muted hover:bg-lumora-nude"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/shop"
                onClick={() => setOpen(false)}
                className="btn-sheen mt-2 rounded-xl bg-lumora-brown px-3 py-2 text-center text-sm font-semibold text-lumora-white"
              >
                Shop New In
              </Link>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
