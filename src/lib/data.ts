export type Category = "Skincare" | "Makeup" | "Sets";

export type SkinType =
  | "All"
  | "Dry"
  | "Oily"
  | "Combination"
  | "Sensitive"
  | "Normal";

export type WhyChooseUsItem = {
  title: string;
  description: string;
  icon: "sparkles" | "leaf" | "shield";
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: Category;
  skinTypes: SkinType[];
  price: number;
  rating: number;
  reviewCount: number;
  badge?: string;
  description: string;
  keyBenefits: string[];
  ingredients: string[];
  heroImage: string;
  gallery: string[];
};

type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string;
};

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=80`;

const pexels = (id: string) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1400`;

export const heroModelImage = unsplash("photo-1524504388940-b1c1722653e1");

export const homepageSecondaryImage = unsplash(
  "photo-1494790108377-be9c29b29330",
);

export const products: Product[] = [
  {
    id: "lumora-dewy-serum",
    slug: "dewy-glass-serum",
    name: "Dewy Glass Serum",
    subtitle: "Niacinamide + Multi-Weight Hyaluronic Acid",
    category: "Skincare",
    skinTypes: ["All", "Dry", "Combination", "Sensitive"],
    price: 42,
    rating: 4.9,
    reviewCount: 1284,
    badge: "Best Seller",
    description:
      "A featherlight serum that visibly boosts radiance while balancing uneven texture. Designed for daily layering under makeup or SPF.",
    keyBenefits: [
      "Boosts long-lasting hydration",
      "Visibly refines pores in 2 weeks",
      "Leaves a dewy, non-sticky finish",
    ],
    ingredients: [
      "5% Niacinamide",
      "Triple Hyaluronic Complex",
      "Snow Mushroom Extract",
      "Panthenol (B5)",
    ],
    heroImage: pexels("3762879"),
    gallery: [pexels("3762879"), unsplash("photo-1571781926291-c477ebfd024b"), pexels("3738343")],
  },
  {
    id: "lumora-cloud-cleanser",
    slug: "cloud-silk-cleanser",
    name: "Cloud Silk Cleanser",
    subtitle: "Cream-to-Foam Comfort Wash",
    category: "Skincare",
    skinTypes: ["All", "Sensitive", "Dry", "Normal"],
    price: 29,
    rating: 4.8,
    reviewCount: 932,
    description:
      "A pH-balanced cleanser that melts sunscreen and daily buildup while preserving your moisture barrier.",
    keyBenefits: [
      "Removes makeup residue without tightness",
      "Supports barrier comfort",
      "Perfect for AM/PM routines",
    ],
    ingredients: [
      "Oat Amino Acids",
      "Glycerin",
      "Rice Milk Lipids",
      "Calendula Extract",
    ],
    heroImage: pexels("3735657"),
    gallery: [pexels("3735657"), unsplash("photo-1522335789203-aabd1fc54bc9"), pexels("6621143")],
  },
  {
    id: "lumora-spf-fluid",
    slug: "sun-veil-spf-50",
    name: "Sun Veil SPF 50",
    subtitle: "Invisible Mineral UV Fluid",
    category: "Skincare",
    skinTypes: ["All", "Oily", "Combination", "Sensitive"],
    price: 36,
    rating: 4.7,
    reviewCount: 611,
    description:
      "Broad-spectrum mineral protection with a silky cast-free finish made for daily wear under makeup.",
    keyBenefits: [
      "No white cast on diverse tones",
      "Lightweight, breathable wear",
      "Blends seamlessly under foundation",
    ],
    ingredients: [
      "14% Zinc Oxide",
      "Green Tea Polyphenols",
      "Vitamin E",
      "Licorice Root",
    ],
    heroImage: unsplash("photo-1596462502278-27bfdc403348"),
    gallery: [unsplash("photo-1596462502278-27bfdc403348"), pexels("6621353"), unsplash("photo-1556228578-8c89e6adf883")],
  },
  {
    id: "lumora-lip-nectar",
    slug: "petal-lip-nectar",
    name: "Petal Lip Nectar",
    subtitle: "High-Shine Peptide Gloss",
    category: "Makeup",
    skinTypes: ["All"],
    price: 24,
    rating: 4.8,
    reviewCount: 2041,
    badge: "New Shade",
    description:
      "A plush gloss-oil hybrid that gives reflective shine and comfortable wear with a subtle petal scent.",
    keyBenefits: [
      "Mirror-like shine",
      "Visibly smoother lip texture",
      "Non-gritty, non-sticky feel",
    ],
    ingredients: [
      "Peptide Complex",
      "Jojoba Seed Oil",
      "Squalane",
      "Pomegranate Ester",
    ],
    heroImage: unsplash("photo-1586495777744-4413f21062fa"),
    gallery: [unsplash("photo-1586495777744-4413f21062fa"), pexels("3373725"), unsplash("photo-1612817159949-195b6eb9e31a")],
  },
  {
    id: "lumora-soft-focus-foundation",
    slug: "soft-focus-foundation",
    name: "Soft Focus Foundation",
    subtitle: "Buildable Skin-Like Coverage",
    category: "Makeup",
    skinTypes: ["Normal", "Dry", "Combination", "Oily"],
    price: 44,
    rating: 4.7,
    reviewCount: 847,
    description:
      "A breathable liquid foundation with medium buildable coverage and a natural radiant-matte finish.",
    keyBenefits: [
      "Blurs texture and redness",
      "Wear-tested up to 12 hours",
      "Transfer-resistant comfort",
    ],
    ingredients: [
      "Adaptive Pigment Blend",
      "Ceramide NP",
      "Niacinamide",
      "Marine Algae Hydrator",
    ],
    heroImage: unsplash("photo-1526045478516-99145907023c"),
    gallery: [unsplash("photo-1526045478516-99145907023c"), pexels("2533266"), unsplash("photo-1515377905703-c4788e51af15")],
  },
  {
    id: "lumora-blush-balm",
    slug: "rose-cloud-blush-balm",
    name: "Rose Cloud Blush Balm",
    subtitle: "Cream Tint for Cheeks + Lips",
    category: "Makeup",
    skinTypes: ["All"],
    price: 28,
    rating: 4.9,
    reviewCount: 1522,
    description:
      "A creamy tint that melts into skin with a soft-focus flush. Build from sheer watercolor to bold bloom.",
    keyBenefits: [
      "Blendable with fingers or brush",
      "Natural, lit-from-within finish",
      "No patchiness over base makeup",
    ],
    ingredients: ["Rosehip Oil", "Vitamin C Ester", "Mango Butter", "Silica Microspheres"],
    heroImage: pexels("6621245"),
    gallery: [pexels("6621245"), unsplash("photo-1512496015851-a90fb38ba796"), pexels("6621143")],
  },
  {
    id: "lumora-night-ritual-set",
    slug: "night-ritual-repair-set",
    name: "Night Ritual Repair Set",
    subtitle: "Cleanser + Serum + Recovery Cream",
    category: "Sets",
    skinTypes: ["All", "Dry", "Sensitive", "Combination"],
    price: 86,
    rating: 4.9,
    reviewCount: 413,
    badge: "Value Set",
    description:
      "Our complete PM ritual curated to soothe, restore, and hydrate overnight for visibly calmer morning skin.",
    keyBenefits: [
      "3-step complete evening routine",
      "Targets dryness and dullness",
      "Exclusive travel pouch included",
    ],
    ingredients: [
      "Ceramides",
      "Niacinamide",
      "Peptides",
      "Centella Asiatica",
    ],
    heroImage: unsplash("photo-1556228578-0d85b1a4d571"),
    gallery: [unsplash("photo-1556228578-0d85b1a4d571"), unsplash("photo-1570194065650-d99fb4e2efb4"), pexels("3738343")],
  },
  {
    id: "lumora-glow-essentials-kit",
    slug: "radiance-essentials-kit",
    name: "Radiance Essentials Kit",
    subtitle: "SPF Fluid + Lip Nectar + Blush Balm",
    category: "Sets",
    skinTypes: ["All"],
    price: 74,
    rating: 4.8,
    reviewCount: 356,
    description:
      "A daytime trio for glow lovers: protect, tint, and shine in less than five minutes.",
    keyBenefits: [
      "Perfect starter set for gifting",
      "Travel-friendly full-size trio",
      "Pairs with all skin tones",
    ],
    ingredients: [
      "Mineral UV Filters",
      "Peptides",
      "Vitamin E",
      "Botanical Emollients",
    ],
    heroImage: unsplash("photo-1571781926291-c477ebfd024b"),
    gallery: [unsplash("photo-1571781926291-c477ebfd024b"), pexels("3373725"), unsplash("photo-1522335789203-aabd1fc54bc9")],
  },
];

export const featuredProducts = [
  "dewy-glass-serum",
  "petal-lip-nectar",
  "soft-focus-foundation",
  "night-ritual-repair-set",
];

export const whyChooseUs: WhyChooseUsItem[] = [
  {
    title: "Clinical-Level Results",
    description:
      "Every launch is validated with independent dermatologist testing and consumer wear studies.",
    icon: "sparkles",
  },
  {
    title: "Consciously Formulated",
    description:
      "Cruelty-free, vegan-friendly formulas with no parabens, drying alcohols, or mineral oil.",
    icon: "leaf",
  },
  {
    title: "Barrier-First Philosophy",
    description:
      "We prioritize hydration, comfort, and skin barrier resilience in every texture we develop.",
    icon: "shield",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t-1",
    name: "Ariana M.",
    role: "Content Creator, Los Angeles",
    quote:
      "The Dewy Glass Serum is genuinely the product I rebuy every month. My makeup sits better and my skin looks alive.",
    avatar: unsplash("photo-1488426862026-3ee34a7d66df"),
  },
  {
    id: "t-2",
    name: "Nadia R.",
    role: "Product Designer, New York",
    quote:
      "Soft Focus Foundation gives me polished coverage without feeling heavy. It wears beautifully through long office days.",
    avatar: unsplash("photo-1544005313-94ddf0286df2"),
  },
  {
    id: "t-3",
    name: "Celine T.",
    role: "Graduate Student, Chicago",
    quote:
      "I have sensitive skin and usually react to everything. LUMORA's cleanser and SPF are now permanent in my routine.",
    avatar: unsplash("photo-1508214751196-bcfd4ca60f91"),
  },
];

export const instagramGallery = [
  unsplash("photo-1522335789203-aabd1fc54bc9"),
  pexels("3373725"),
  unsplash("photo-1512496015851-a90fb38ba796"),
  pexels("3738343"),
  unsplash("photo-1596462502278-27bfdc403348"),
  pexels("6621245"),
];

export const skinTypeOptions: SkinType[] = [
  "All",
  "Dry",
  "Oily",
  "Combination",
  "Sensitive",
  "Normal",
];

export const categoryOptions: Array<"All" | Category> = [
  "All",
  "Skincare",
  "Makeup",
  "Sets",
];

export const founder = {
  name: "Maya Ionescu",
  title: "Founder & Creative Director",
  image: unsplash("photo-1573496359142-b8d87734a5a2"),
  quote:
    "I started LUMORA to create beauty rituals that feel elevated yet effortless. Glow should never feel complicated.",
};

export const brandStory = [
  "LUMORA Beauty was born in 2021 from a simple belief: glow is not a trend, it is a daily ritual of confidence. We formulate skin-first makeup and treatment-driven skincare that works for real routines, real commutes, and real lives.",
  "Our labs in California collaborate with chemists and dermatologists to build products that blend efficacy with sensorial pleasure. Every texture is tested for comfort, layerability, and long-wear elegance.",
  "Today, LUMORA is trusted by a global community who wants premium results without excess steps. We call it intentional beauty: less noise, more radiance.",
];

export const brandValues = [
  {
    title: "Cruelty-Free",
    detail:
      "No animal testing at any stage of product development or third-party validation.",
  },
  {
    title: "Vegan Formulas",
    detail:
      "Core collection is vegan and free from beeswax, lanolin, and carmine-derived pigments.",
  },
  {
    title: "Dermatologically Tested",
    detail:
      "Each formula is patch-tested and evaluated for sensitive skin compatibility.",
  },
];

export const contactInfo = {
  email: "hello@lumorabeauty.com",
  support: "support@lumorabeauty.com",
  phone: "+1 (213) 555-0142",
  address: "742 Spring Street, Los Angeles, CA 90014",
  instagram: "https://www.instagram.com/",
  tiktok: "https://www.tiktok.com/",
  pinterest: "https://www.pinterest.com/",
};

export const getProductBySlug = (slug: string) =>
  products.find((product) => product.slug === slug);

export const getFeaturedProducts = () =>
  featuredProducts
    .map((slug) => products.find((product) => product.slug === slug))
    .filter((product): product is Product => Boolean(product));

export const getRelatedProducts = (slug: string) => {
  const product = getProductBySlug(slug);
  if (!product) {
    return [];
  }

  return products
    .filter(
      (candidate) =>
        candidate.slug !== slug && candidate.category === product.category,
    )
    .slice(0, 3);
};
