import type { Metadata } from "next";
import ShopPage from "@/components/site/shop-page";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse LUMORA Beauty skincare and makeup collections.",
};

export default function ShopRoute() {
  return <ShopPage />;
}
