/**
 * Seed catalogue, loaded into the database by `npm run db:seed` (src/db/seed.ts).
 * Photography: Unsplash (https://unsplash.com/license). Every image and
 * detail crop was checked for third-party logos or labels.
 */

import type { ProductImage } from "./schema/catalog";

export type SeedCategory = {
  slug: string;
  name: string;
  children: { slug: string; name: string }[];
};

export type SeedProduct = {
  slug: string;
  name: string;
  detail: string;
  sku: string;
  price: number;
  compareAt?: number;
  badge?: "New" | "Limited";
  /** "department/category" slug path. */
  category: string;
  description: string;
  details: string[];
  care: string;
  sizes: { label: string; stock: number }[];
  images: ProductImage[];
};

/** Departments and their categories, in navigation order. */
export const seedCategories: SeedCategory[] = [
  {
    slug: "women",
    name: "Women",
    children: [
      { slug: "ready-to-wear", name: "Ready-to-wear" },
      { slug: "knitwear", name: "Knitwear" },
      { slug: "dresses", name: "Dresses" },
    ],
  },
  {
    slug: "men",
    name: "Men",
    children: [
      { slug: "outerwear", name: "Outerwear" },
      { slug: "shoes", name: "Shoes" },
    ],
  },
  {
    slug: "accessories",
    name: "Accessories",
    children: [
      { slug: "eyewear", name: "Eyewear" },
      { slug: "jewellery", name: "Jewellery" },
    ],
  },
];

const W = 1600;

function shot(id: string): string {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${W}&q=80`;
}

/** Zoomed detail crop around a focal point (x, y in 0–1), 4:5 portrait. */
function detail(id: string, x: number, y: number, zoom: number): string {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&crop=focalpoint&fp-x=${x}&fp-y=${y}&fp-z=${zoom}&w=${W}&h=${W * 1.25}&q=80`;
}

const oneSize = (stock: number) => [{ label: "One size", stock }];

/** Listed newest first: the seed gives earlier entries later created_at times. */
export const seedProducts: SeedProduct[] = [
  {
    slug: "satin-cargo-trouser",
    name: "Satin Cargo Trouser",
    detail: "Blush",
    sku: "AT-RTW-1042",
    price: 980,
    badge: "New",
    category: "women/ready-to-wear",
    description:
      "A relaxed cargo trouser cut from fluid washed satin. An elasticated waist and gathered cuffs give an easy shape that dresses up with a heel or down with a flat.",
    details: [
      "100% silk satin, washed for a soft hand",
      "Elasticated waist with patch pockets",
      "Gathered, elasticated cuffs",
      "Relaxed fit; take your usual size",
      "Made in Italy",
    ],
    care: "Dry clean only. Store folded, away from direct light.",
    sizes: [
      { label: "XS", stock: 2 },
      { label: "S", stock: 4 },
      { label: "M", stock: 0 },
      { label: "L", stock: 3 },
      { label: "XL", stock: 1 },
    ],
    images: [
      {
        src: shot("1594633312681-425c7b97ccd1"),
        alt: "Blush satin cargo trousers worn with nude heels, front view",
      },
      {
        src: detail("1594633312681-425c7b97ccd1", 0.5, 0.35, 2),
        alt: "Close-up of the elasticated waist and patch pockets",
      },
      {
        src: detail("1594633312681-425c7b97ccd1", 0.5, 0.85, 2.5),
        alt: "Close-up of the gathered cuff at the ankle",
      },
    ],
  },
  {
    slug: "silk-twill-bomber",
    name: "Silk Twill Bomber",
    detail: "Terracotta",
    sku: "AT-RTW-2210",
    price: 1650,
    category: "men/outerwear",
    description:
      "A lightweight bomber in dense silk twill with a soft sheen. Ribbed trims and a utility sleeve pocket keep the shape classic; the colour makes it anything but.",
    details: [
      "100% silk twill; cupro lining",
      "Two-way metal zip",
      "Ribbed collar, cuffs and hem",
      "Zipped utility pocket on the left sleeve",
      "Regular fit",
    ],
    care: "Dry clean only.",
    sizes: [
      { label: "S", stock: 0 },
      { label: "M", stock: 1 },
      { label: "L", stock: 2 },
      { label: "XL", stock: 0 },
    ],
    images: [
      {
        src: shot("1591047139829-d91aecb6caea"),
        alt: "Terracotta silk bomber jacket held up on a hanger",
      },
      {
        src: detail("1591047139829-d91aecb6caea", 0.62, 0.6, 2.5),
        alt: "Close-up of the zipped utility pocket on the sleeve",
      },
      {
        src: detail("1591047139829-d91aecb6caea", 0.45, 0.62, 2),
        alt: "Close-up of the front zip, welt pocket and ribbed hem",
      },
    ],
  },
  {
    slug: "crochet-poncho",
    name: "Crochet Cotton Poncho",
    detail: "Ivory",
    sku: "AT-RTW-1187",
    price: 890,
    category: "women/knitwear",
    description:
      "Hand-crocheted in an open stitch from organic cotton, finished with a knotted fringe. Layer it over a slip dress or a simple white shirt.",
    details: [
      "100% organic cotton",
      "Hand-crocheted open stitch",
      "V-neck; knotted fringe hem",
      "Approx. 70 cm from shoulder to point",
    ],
    care: "Hand wash cold and dry flat.",
    sizes: oneSize(6),
    images: [
      {
        src: shot("1434389677669-e08b4cac3105"),
        alt: "Ivory crochet poncho with a fringed hem on a wooden hanger",
      },
      {
        src: detail("1434389677669-e08b4cac3105", 0.5, 0.4, 2.2),
        alt: "Close-up of the open crochet stitch at the neckline",
      },
      {
        src: detail("1434389677669-e08b4cac3105", 0.5, 0.85, 2.5),
        alt: "Close-up of the knotted fringe at the hem",
      },
    ],
  },
  {
    slug: "suede-brogue-derby",
    name: "Suede Brogue Derby",
    detail: "Sage green",
    sku: "AT-SHO-3305",
    price: 760,
    compareAt: 950,
    category: "men/shoes",
    description:
      "A laceless derby in brushed suede with traditional broguing, set on a stacked leather sole. Unlined for a soft, glove-like fit from the first wear.",
    details: [
      "Calf suede upper",
      "Hand-punched brogue detailing",
      "Stacked leather sole and heel",
      "Fits true to size",
      "Made in Portugal",
    ],
    care: "Brush with a suede brush; protect with a suede spray before wear.",
    sizes: [
      { label: "EU 40", stock: 1 },
      { label: "EU 41", stock: 0 },
      { label: "EU 42", stock: 2 },
      { label: "EU 43", stock: 3 },
      { label: "EU 44", stock: 1 },
      { label: "EU 45", stock: 0 },
    ],
    images: [
      {
        src: shot("1560343090-f0409e92791a"),
        alt: "Sage green suede brogue shoe on a pale pink plinth",
      },
      {
        src: detail("1560343090-f0409e92791a", 0.55, 0.5, 2),
        alt: "Side view of the suede upper and stacked sole",
      },
      {
        src: detail("1560343090-f0409e92791a", 0.6, 0.55, 3),
        alt: "Close-up of the hand-punched brogue detailing",
      },
    ],
  },
  {
    slug: "floral-wrap-dress",
    name: "Floral Crêpe Wrap Dress",
    detail: "Ivory rose print",
    sku: "AT-RTW-1310",
    price: 1290,
    badge: "Limited",
    category: "women/dresses",
    description:
      "A fluid wrap dress in printed crêpe de chine, tied at the waist and falling to a split midi hem. The rose print is engineered from an archive watercolour.",
    details: [
      "100% silk crêpe de chine",
      "Self-tie wrap waist",
      "Short kimono sleeves",
      "Midi length with front split",
      "Limited run of 150 pieces",
    ],
    care: "Dry clean only. Steam gently on the reverse.",
    sizes: [
      { label: "XS", stock: 0 },
      { label: "S", stock: 0 },
      { label: "M", stock: 0 },
      { label: "L", stock: 0 },
    ],
    images: [
      {
        src: shot("1496747611176-843222e1e57c"),
        alt: "A woman in an ivory rose-print wrap dress by the sea",
      },
      {
        src: detail("1496747611176-843222e1e57c", 0.45, 0.3, 2),
        alt: "Close-up of the tie waist and kimono sleeve",
      },
    ],
  },
  {
    slug: "round-metal-sunglasses",
    name: "Round Metal Sunglasses",
    detail: "Gold, green lenses",
    sku: "AT-EYE-0051",
    price: 420,
    category: "accessories/eyewear",
    description:
      "A slim round frame in gold-tone metal with mineral glass lenses. Lightweight enough to forget you're wearing them.",
    details: [
      "Gold-tone metal frame",
      "Green mineral glass lenses, 100% UV protection",
      "Adjustable nose pads",
      "Lens width 49 mm; bridge 21 mm",
      "Supplied with a leather case",
    ],
    care: "Clean with the microfibre cloth provided.",
    sizes: oneSize(12),
    images: [
      {
        src: shot("1511499767150-a48a237f0083"),
        alt: "Gold round-frame sunglasses with green lenses on a white surface",
      },
      {
        src: detail("1511499767150-a48a237f0083", 0.35, 0.5, 2.2),
        alt: "Close-up of the round green lenses and bridge",
      },
      {
        src: detail("1511499767150-a48a237f0083", 0.75, 0.45, 2.5),
        alt: "Close-up of the slim gold temple",
      },
    ],
  },
  {
    slug: "crystal-drop-earrings",
    name: "Crystal Drop Earrings",
    detail: "Sapphire blue",
    sku: "AT-JWL-7702",
    price: 1180,
    badge: "New",
    category: "accessories/jewellery",
    description:
      "Statement drops set with baguette-cut crystals around a pear-shaped sapphire-blue stone. Each crystal is hand set in rhodium-plated brass.",
    details: [
      "Rhodium-plated brass",
      "Hand-set crystals",
      "Clip-on fastening; post version on request",
      "Length 6 cm",
    ],
    care: "Keep away from water and perfume. Store in the pouch provided.",
    sizes: oneSize(2),
    images: [
      {
        src: shot("1535632066927-ab7c9ab60908"),
        alt: "Ornate crystal earrings with blue stones on a monstera leaf",
      },
      {
        src: detail("1535632066927-ab7c9ab60908", 0.6, 0.35, 2.2),
        alt: "Close-up of the pear-shaped blue stone and baguette crystals",
      },
      {
        src: detail("1535632066927-ab7c9ab60908", 0.4, 0.65, 2.5),
        alt: "Close-up of the second earring on the leaf",
      },
    ],
  },
  {
    slug: "pave-infinity-bracelet",
    name: "Pavé Infinity Bracelet",
    detail: "Rose gold",
    sku: "AT-JWL-7815",
    price: 1540,
    category: "accessories/jewellery",
    description:
      "A continuous chain of infinity links, each paved with crystals. Slips over the hand and sits close to the wrist.",
    details: [
      "Rose gold-plated sterling silver",
      "Pavé-set crystals",
      "Rigid bangle construction",
    ],
    care: "Polish gently with a soft cloth. Avoid contact with water.",
    sizes: [
      { label: "S", stock: 3 },
      { label: "M", stock: 5 },
      { label: "L", stock: 2 },
    ],
    images: [
      {
        src: shot("1611591437281-460bfbe1220a"),
        alt: "Rose gold bracelet with a pavé infinity motif on a pink background",
      },
      {
        src: detail("1611591437281-460bfbe1220a", 0.5, 0.5, 2),
        alt: "Close-up of the pavé infinity links",
      },
      {
        src: detail("1611591437281-460bfbe1220a", 0.3, 0.5, 3),
        alt: "Macro view of the crystal setting",
      },
    ],
  },
];
