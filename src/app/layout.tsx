import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import CursorGlow from "@/components/site/cursor-glow";
import FloatingCart from "@/components/site/floating-cart";
import Footer from "@/components/site/footer";
import Header from "@/components/site/header";
import MobileBottomNav from "@/components/site/mobile-bottom-nav";
import PageTransition from "@/components/site/page-transition";
import { CartProvider } from "@/lib/cart-context";
import "./globals.css";
import "swiper/css";
import "swiper/css/pagination";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lumora-beauty.com"),
  title: {
    default: "LUMORA Beauty | Glow Beyond Limits",
    template: "%s | LUMORA Beauty",
  },
  description:
    "LUMORA Beauty crafts glow-first skincare and makeup essentials designed for confident, modern routines.",
  keywords: [
    "LUMORA Beauty",
    "skincare",
    "makeup",
    "luxury beauty",
    "clean beauty",
  ],
  openGraph: {
    title: "LUMORA Beauty",
    description: "Glow Beyond Limits",
    type: "website",
    siteName: "LUMORA Beauty",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${playfair.variable}`}
    >
      <body className="min-h-screen overflow-x-clip bg-lumora-nude text-lumora-brown">
        <CartProvider>
          <CursorGlow />
          <div className="relative flex min-h-screen flex-col">
            <Header />
            <PageTransition>{children}</PageTransition>
            <Footer />
            <FloatingCart />
            <MobileBottomNav />
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
