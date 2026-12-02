/**
 * Sample editorial content for the storefront (products: ./products.ts).
 * Photography: Unsplash (https://unsplash.com/license). Images showing
 * third-party logos were deliberately excluded.
 */

export type Img = {
  src: string;
  alt: string;
};

export type Collection = {
  slug: string;
  name: string;
  href: string;
  image: Img;
};

export type Story = {
  eyebrow: string;
  title: string;
  body: string;
  cta: { label: string; href: string };
  image: Img;
};

/** Unsplash CDN URL, pre-cropped to a sensible source size. */
function unsplash(id: string, width = 1600): string {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;
}

export const hero = {
  eyebrow: "Autumn–Winter 2026",
  title: "The Quiet Season",
  body: "Soft tailoring, hand-finished leather and knitwear made to be lived in.",
  cta: { label: "Discover the collection", href: "/collections/autumn-winter" },
  image: {
    src: unsplash("1581044777550-4cfa60707c03", 2400),
    alt: "A woman in a pink ruffled dress holding sunglasses in a golden field",
  },
} satisfies Story;

export const collections: Collection[] = [
  {
    slug: "women",
    name: "Women",
    href: "/women",
    image: {
      src: unsplash("1485968579580-b6d095142e6e", 1200),
      alt: "A woman in a tartan coat carrying a handbag on a city street",
    },
  },
  {
    slug: "men",
    name: "Men",
    href: "/men",
    image: {
      src: unsplash("1487222477894-8943e31ef7b2", 1200),
      alt: "A man in a brown leather biker jacket and round sunglasses",
    },
  },
  {
    slug: "bags",
    name: "Bags",
    href: "/bags",
    image: {
      src: unsplash("1591561954557-26941169b49e", 1200),
      alt: "A structured handbag in a floral print against a dark background",
    },
  },
  {
    slug: "jewellery",
    name: "Jewellery",
    href: "/jewellery",
    image: {
      src: unsplash("1617038220319-276d3cfab638", 1200),
      alt: "Chunky gold rings resting beside a pebble in soft shadow",
    },
  },
];

export const stories: Story[] = [
  {
    eyebrow: "Evening",
    title: "Colour, in motion",
    body: "Bias-cut silk that moves with every step. The evening edit pairs saturated colour with clean, uncluttered lines.",
    cta: { label: "Shop eveningwear", href: "/women/eveningwear" },
    image: {
      src: unsplash("1595777457583-95e059d581b8", 1400),
      alt: "A woman twirling in a flowing red gown outside a stone building",
    },
  },
  {
    eyebrow: "Menswear",
    title: "Leather, worn in",
    body: "Outerwear cut from vegetable-tanned hides that soften and take on character with every season.",
    cta: { label: "Shop outerwear", href: "/men/outerwear" },
    image: {
      src: unsplash("1520975954732-35dd22299614", 1400),
      alt: "A man in a black leather jacket crouching on a brick ledge",
    },
  },
];

export const atelierBanner: Story = {
  eyebrow: "The Atelier",
  title: "Made to last, cared for in-house",
  body: "Every piece is backed by our workshop: alterations, repairs and restoration for as long as you own it.",
  cta: { label: "Explore services", href: "/services" },
  image: {
    src: unsplash("1445205170230-053b83016050", 2400),
    alt: "Rails of knitwear and coats in warm tones inside a boutique",
  },
};

export const services = [
  {
    title: "Complimentary delivery",
    body: "Free express shipping and returns on every order.",
  },
  {
    title: "Personal styling",
    body: "Book a one-to-one appointment in store or by video.",
  },
  {
    title: "Signature packaging",
    body: "Each order arrives wrapped, with a handwritten card on request.",
  },
];

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function formatPrice(value: number): string {
  return currency.format(value);
}
