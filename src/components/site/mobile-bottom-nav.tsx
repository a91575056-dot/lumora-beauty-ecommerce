"use client";

import { Home, Info, Mail, ShoppingBag, Store } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/cart-context";

const items = [
  { href: "/", label: "Home", icon: Home },
  { href: "/shop", label: "Shop", icon: Store },
  { href: "/about", label: "About", icon: Info },
  { href: "/contact", label: "Contact", icon: Mail },
];

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { totalItems, setCartOpen } = useCart();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-lumora-brown/10 bg-white/88 px-3 pb-[calc(0.7rem+env(safe-area-inset-bottom))] pt-2 backdrop-blur-xl md:hidden"
      aria-label="Mobile bottom navigation"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-5 gap-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/shop"
              ? pathname === "/shop" || pathname.startsWith("/product/")
              : pathname === item.href;

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`flex flex-col items-center gap-1 rounded-xl px-2 py-2 text-[0.64rem] transition ${
                  active
                    ? "bg-lumora-rose/30 text-lumora-brown"
                    : "text-lumora-muted hover:bg-lumora-nude/90"
                }`}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}

        <li>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative flex w-full flex-col items-center gap-1 rounded-xl px-2 py-2 text-[0.64rem] text-lumora-muted transition hover:bg-lumora-nude/90"
            aria-label="Open cart"
          >
            <ShoppingBag size={16} />
            <span>Cart</span>
            {totalItems > 0 ? (
              <span className="absolute right-2 top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-lumora-brown px-1 text-[0.58rem] font-semibold text-lumora-white">
                {totalItems}
              </span>
            ) : null}
          </button>
        </li>
      </ul>
    </nav>
  );
}
