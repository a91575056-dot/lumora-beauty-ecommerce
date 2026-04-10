import { FlaskConical, Leaf, ShieldCheck, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ProductCarousel from "@/components/ui/product-carousel";
import ParallaxImage from "@/components/ui/parallax-image";
import SectionReveal from "@/components/ui/section-reveal";
import {
  getFeaturedProducts,
  heroModelImage,
  homepageSecondaryImage,
  instagramGallery,
  testimonials,
  whyChooseUs,
} from "@/lib/data";

const iconMap = {
  sparkles: Sparkles,
  leaf: Leaf,
  shield: ShieldCheck,
};

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();

  return (
    <div className="space-y-12 sm:space-y-16">
      <section className="section-padding pb-8 sm:pb-10">
        <div className="mx-auto grid w-full max-w-[1280px] gap-7 lg:grid-cols-[1.04fr_0.96fr] lg:items-center">
          <SectionReveal className="space-y-5">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-lumora-brown/15 bg-white/75 px-3 py-1 text-[0.68rem] uppercase tracking-[0.2em] text-lumora-muted">
              <Sparkles size={12} />
              New Season Rituals
            </p>
            <h1 className="font-display text-5xl leading-[0.95] sm:text-6xl md:text-7xl">
              Radiance Starts Here
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-lumora-muted sm:text-lg">
              Minimal-luxury skincare and makeup designed to elevate your everyday glow with
              formulas that perform beautifully on real skin.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="btn-sheen rounded-2xl bg-lumora-brown px-6 py-3 text-sm font-semibold text-lumora-white transition hover:-translate-y-0.5"
              >
                Shop Now
              </Link>
              <Link
                href="/about"
                className="rounded-2xl border border-lumora-brown/20 bg-white px-6 py-3 text-sm font-medium transition hover:bg-lumora-white"
              >
                Discover Our Story
              </Link>
            </div>
            <div className="grid max-w-md grid-cols-3 gap-3 pt-2 text-center">
              {[
                { label: "Customers", value: "65K+" },
                { label: "Products", value: "40+" },
                { label: "Reviews", value: "4.9/5" },
              ].map((metric) => (
                <div key={metric.label} className="rounded-2xl border border-lumora-brown/10 bg-white/85 p-3">
                  <p className="font-display text-2xl">{metric.value}</p>
                  <p className="text-[0.65rem] uppercase tracking-[0.15em] text-lumora-muted">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <ParallaxImage
              src={heroModelImage}
              alt="LUMORA Beauty campaign model with glowing skin"
              priority
              className="h-[65svh] min-h-[430px] max-h-[760px] lg:h-[74vh]"
            />
          </SectionReveal>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="mx-auto w-full max-w-[1280px] space-y-6">
          <SectionReveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-lumora-muted">Featured</p>
              <h2 className="font-display text-4xl">Glow Bestsellers</h2>
            </div>
            <Link href="/shop" className="text-sm text-lumora-muted hover:text-lumora-brown">
              View Full Collection →
            </Link>
          </SectionReveal>

          <SectionReveal delay={0.08}>
            <ProductCarousel products={featuredProducts} />
          </SectionReveal>
        </div>
      </section>

      <section className="section-padding">
        <SectionReveal className="mx-auto w-full max-w-[1280px] space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-lumora-muted">Why Choose Us</p>
            <h2 className="font-display text-4xl">Luxury That Performs</h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {whyChooseUs.map((item) => {
              const Icon = iconMap[item.icon] ?? FlaskConical;

              return (
                <article
                  key={item.title}
                  className="soft-card lux-shadow rounded-[1.3rem] p-5 transition hover:-translate-y-1"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-lumora-rose/30 text-lumora-brown">
                    <Icon size={19} />
                  </span>
                  <h3 className="mt-4 font-display text-2xl">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-lumora-muted">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </SectionReveal>
      </section>

      <section className="section-padding pt-0">
        <div className="mx-auto grid w-full max-w-[1280px] gap-7 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
          <SectionReveal className="order-2 space-y-4 lg:order-1">
            <p className="text-xs uppercase tracking-[0.22em] text-lumora-muted">Community Love</p>
            <h2 className="font-display text-4xl">Real Glow, Real Stories</h2>
            <div className="space-y-3">
              {testimonials.map((testimonial) => (
                <article key={testimonial.id} className="soft-card rounded-2xl p-4">
                  <p className="text-sm leading-relaxed text-lumora-brown">“{testimonial.quote}”</p>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="relative h-10 w-10 overflow-hidden rounded-full">
                      <Image
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                        sizes="40px"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{testimonial.name}</p>
                      <p className="text-xs text-lumora-muted">{testimonial.role}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1} className="order-1 lg:order-2">
            <ParallaxImage
              src={homepageSecondaryImage}
              alt="Beauty editorial style close up"
              className="h-[58svh] min-h-[390px]"
            />
          </SectionReveal>
        </div>
      </section>

      <section className="section-padding pt-0">
        <SectionReveal className="mx-auto w-full max-w-[1280px]">
          <div className="mb-4 flex items-end justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-lumora-muted">On Instagram</p>
              <h2 className="font-display text-4xl">#GlowBeyondLimits</h2>
            </div>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden text-sm text-lumora-muted hover:text-lumora-brown sm:block"
            >
              Follow @lumorabeauty
            </a>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {instagramGallery.map((image, index) => (
              <div
                key={image}
                className={`group relative aspect-square overflow-hidden rounded-2xl ${
                  index % 3 === 0 ? "animate-float" : ""
                }`}
              >
                <Image
                  src={image}
                  alt={`LUMORA Beauty social gallery image ${index + 1}`}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
              </div>
            ))}
          </div>
        </SectionReveal>
      </section>

      <section className="section-padding pt-0">
        <SectionReveal className="mx-auto w-full max-w-[920px] rounded-[1.8rem] border border-lumora-brown/10 bg-white/92 p-6 text-center shadow-lg sm:p-10">
          <p className="text-xs uppercase tracking-[0.24em] text-lumora-muted">Newsletter</p>
          <h2 className="mt-2 font-display text-4xl">Unlock 15% Off Your First Ritual</h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-lumora-muted">
            Be first to access new drops, shade launches, and skincare masterclasses curated by
            our in-house artists.
          </p>
          <form className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="Enter your email"
              className="input-reset w-full text-sm"
            />
            <button
              type="submit"
              className="btn-sheen rounded-xl bg-lumora-brown px-5 py-3 text-sm font-semibold text-lumora-white"
            >
              Join Now
            </button>
          </form>
        </SectionReveal>
      </section>
    </div>
  );
}
