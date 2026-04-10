import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ui/product-card";
import ProductGallery from "@/components/ui/product-gallery";
import ProductPurchasePanel from "@/components/ui/product-purchase-panel";
import SectionReveal from "@/components/ui/section-reveal";
import { getProductBySlug, getRelatedProducts, products } from "@/lib/data";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [product.heroImage],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product.slug);

  return (
    <div className="section-padding space-y-10">
      <section className="mx-auto w-full max-w-[1240px]">
        <div className="grid gap-6 lg:grid-cols-[1.02fr_0.98fr]">
          <SectionReveal>
            <ProductGallery images={product.gallery} alt={product.name} />
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <ProductPurchasePanel product={product} />
          </SectionReveal>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[1240px] gap-5 lg:grid-cols-2">
        <SectionReveal className="soft-card rounded-[1.5rem] p-5 sm:p-6">
          <h2 className="font-display text-3xl">What It Does</h2>
          <ul className="mt-4 space-y-2 text-sm text-lumora-muted">
            {product.keyBenefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2">
                <span className="mt-1 inline-flex h-1.5 w-1.5 rounded-full bg-lumora-brown" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </SectionReveal>

        <SectionReveal delay={0.1} className="soft-card rounded-[1.5rem] p-5 sm:p-6">
          <h2 className="font-display text-3xl">Skin Type Match</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {product.skinTypes.map((type) => (
              <span
                key={type}
                className="rounded-full border border-lumora-brown/20 bg-white px-3 py-1 text-xs text-lumora-muted"
              >
                {type}
              </span>
            ))}
          </div>
          <p className="mt-4 text-sm text-lumora-muted">
            Dermatologist tested. Avoid direct eye contact. Patch test before first use.
          </p>
        </SectionReveal>
      </section>

      <section className="mx-auto w-full max-w-[1240px] space-y-5">
        <SectionReveal>
          <h2 className="font-display text-4xl">Related Products</h2>
        </SectionReveal>
        <SectionReveal delay={0.08}>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </SectionReveal>
      </section>
    </div>
  );
}
