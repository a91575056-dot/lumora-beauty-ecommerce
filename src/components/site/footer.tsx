import Link from "next/link";

const quickLinks = [
  { href: "/shop", label: "Shop All" },
  { href: "/about", label: "Our Story" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-lumora-brown/10 bg-white/80 backdrop-blur-sm">
      <div className="mx-auto grid w-full max-w-[1280px] gap-10 px-4 py-12 sm:px-6 lg:grid-cols-3 lg:px-10">
        <div className="space-y-3">
          <p className="font-display text-2xl">LUMORA Beauty</p>
          <p className="max-w-sm text-sm text-lumora-muted">
            Elevated skincare and makeup rituals designed for luminous, confident everyday wear.
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.24em] text-lumora-muted">
            Quick Links
          </p>
          <ul className="space-y-2 text-sm">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition hover:text-lumora-muted">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.24em] text-lumora-muted">
            Customer Care
          </p>
          <p className="text-sm text-lumora-muted">Mon - Fri, 8:00 AM - 6:00 PM PT</p>
          <a href="mailto:hello@lumorabeauty.com" className="text-sm hover:text-lumora-muted">
            hello@lumorabeauty.com
          </a>
        </div>
      </div>
      <div className="border-t border-lumora-brown/10 px-4 py-4 text-center text-xs text-lumora-muted">
        © {new Date().getFullYear()} LUMORA Beauty. All rights reserved.
      </div>
    </footer>
  );
}
