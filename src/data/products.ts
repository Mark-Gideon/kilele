/**
 * MARKET CATALOGUE — DRAFT PRODUCTS AND PRICES
 * Replace with real prices before launch. Later this moves to the
 * Supabase `products` table so it can be edited from the admin.
 */

export type CategoryId = "fresh-cuts" | "whole-goat" | "combos" | "breeding" | "extras";

export type Art =
  | "ribs"
  | "leg"
  | "cubes"
  | "mince"
  | "mutura"
  | "goat"
  | "box"
  | "kachumbari"
  | "spice"
  | "charcoal"
  | "soda"
  | "breeding";

export type Preparation = { id: string; name: string; extraPerKg: number; note?: string };

export type GoatTier = {
  id: string;
  name: string;
  dressedKg: string;
  price: number;
  idealFor: string;
};

export type Processing = { id: string; name: string; extra: number; note?: string };

export type Product = {
  slug: string;
  name: string;
  category: CategoryId;
  short: string;
  description: string;
  /** How the price is quoted. */
  unit: "kg" | "pack" | "goat" | "animal" | "item";
  price: number;
  weights?: number[]; // kg options for per-kg items
  cuts?: string[];
  preparations?: Preparation[];
  tiers?: GoatTier[];
  processing?: Processing[];
  leadTime: string;
  tags?: string[];
  art: Art;
  upsell?: boolean;
  /** Enquiry-only items (e.g. breeding stock) skip the cart. */
  enquiryOnly?: boolean;
  serves?: string;
  /** Photos in /public (first one is the main image). */
  images?: string[];
  /** Looping product video (vertical clip) with poster frame. */
  video?: Video;
};

export type Video = { src: string; poster: string; label: string };

/** Videos live in /public/videos — names match where they're used. */
export const videos = {
  chomaBox: { src: "/videos/choma-box.mp4", poster: "/videos/choma-box-poster.webp", label: "Nyama choma roasting over charcoal" },
  does: { src: "/videos/does.mp4", poster: "/videos/does-poster.webp", label: "Galla does on the farm" },
  does2: { src: "/videos/does2.mp4", poster: "/videos/does2-poster.webp", label: "A young Galla doe" },
  tumbukiza: { src: "/videos/tumbukiza.mp4", poster: "/videos/tumbukiza-poster.webp", label: "Goat tumbukiza stew being served" },
} satisfies Record<string, Video>;

export const categories: { id: CategoryId; name: string; blurb: string; art: Art; image: string }[] = [
  { id: "fresh-cuts", name: "Fresh Cuts & Ready-to-Grill", blurb: "Choma ribs, leg, tumbukiza cubes and mince — raw, marinated or pre-roasted.", art: "ribs", image: "/images/market/goat-limb.webp" },
  { id: "whole-goat", name: "Whole Galla Mbuzi", blurb: "For ruracio, birthdays, corporate events — or share one with neighbours.", art: "goat", image: "/images/farm/galla-goats.webp" },
  { id: "combos", name: "Choma Combos", blurb: "Ready-made boxes sized by headcount, with ugali flour, kachumbari and soft drinks.", art: "box", image: "/images/market/choma4.webp" },
  { id: "breeding", name: "Breeding Stock", blurb: "Galla and Galla × Boer does and bucks for fellow farmers.", art: "breeding", image: "/images/farm/buck2.webp" },
  { id: "extras", name: "Sides & Extras", blurb: "Kachumbari, choma spice, charcoal and soft drinks.", art: "kachumbari", image: "/images/market/kachumbari.webp" },
];

const standardPreps: Preparation[] = [
  { id: "raw", name: "Raw", extraPerKg: 0 },
  { id: "marinated", name: "Marinated (house choma rub)", extraPerKg: 100 },
  { id: "pre-roasted", name: "Pre-roasted & vacuum-packed", extraPerKg: 250, note: "Reheat on the grill in 15 minutes" },
];

export const products: Product[] = [
  // ---------- Fresh cuts ----------
  {
    slug: "choma-ribs-and-leg",
    name: "Choma Ribs & Leg",
    category: "fresh-cuts",
    short: "The classic nyama choma cut: ribs and leg on the bone.",
    description:
      "Bone-in ribs and leg from Kitui Galla goats, cut for the charcoal grill. Rich, tender and built for slow roasting.",
    unit: "kg",
    price: 1100,
    weights: [1, 2, 5],
    cuts: ["Ribs & leg mix", "Ribs only", "Leg only"],
    preparations: standardPreps,
    leadTime: "Saturday Drop",
    tags: ["Best seller", "Choma"],
    art: "ribs",
  },
  {
    slug: "tumbukiza-wet-fry-cubes",
    name: "Tumbukiza / Wet Fry Cubes",
    category: "fresh-cuts",
    short: "Bite-size cubes for stews, wet fry and tumbukiza.",
    description: "Boneless and bone-in cubes from shoulder and neck, cut evenly so they cook through at the same pace.",
    unit: "kg",
    price: 1000,
    weights: [1, 2, 5],
    cuts: ["Bone-in cubes", "Boneless cubes"],
    preparations: standardPreps.slice(0, 2),
    leadTime: "Saturday Drop",
    tags: ["Stew"],
    art: "cubes",
  },
  {
    slug: "minced-mbuzi",
    name: "Minced Mbuzi",
    category: "fresh-cuts",
    short: "Lean goat mince for samosa, kebabs and pasta.",
    description: "Freshly minced lean goat meat. Ideal for samosa filling, kebabs and burgers.",
    unit: "kg",
    price: 950,
    weights: [1, 2],
    preparations: [standardPreps[0]],
    leadTime: "Saturday Drop",
    art: "mince",
  },
  {
    slug: "mutura-and-soup-pack",
    name: "Mutura & Soup Pack",
    category: "fresh-cuts",
    short: "Everything for mutura and a pot of goat soup.",
    description: "Cleaned intestines and blood for mutura plus bones and offal for soup. Prepared to order.",
    unit: "pack",
    price: 600,
    leadTime: "Saturday Drop · limited per batch",
    tags: ["Limited"],
    art: "mutura",
  },

  // ---------- Whole goat ----------
  {
    slug: "whole-galla-mbuzi",
    name: "Whole Kitui Galla Mbuzi",
    category: "whole-goat",
    short: "A whole goat for your event, processed the way you want.",
    description:
      "Choose the size, how you want it processed and your event date. Lock it in with a 50% M-Pesa deposit and pay the balance on delivery.",
    unit: "goat",
    price: 16500,
    tiers: [
      { id: "medium", name: "Small / Medium", dressedKg: "12–15 kg dressed meat", price: 16500, idealFor: "Family gatherings, birthdays" },
      { id: "prime", name: "Large / Prime", dressedKg: "16–22+ kg dressed meat", price: 22500, idealFor: "Ruracio, corporate events, large parties" },
    ],
    processing: [
      { id: "live", name: "Live delivery", extra: 0, note: "Delivered alive with movement permit" },
      { id: "dressed", name: "Slaughtered & dressed whole", extra: 1000 },
      { id: "portioned", name: "Slaughtered & cut into portion packs", extra: 2000 },
      { id: "portioned-mutura", name: "Portion packs + mutura & soup pack", extra: 2500 },
    ],
    leadTime: "Book at least 3 days ahead",
    tags: ["Events", "Deposit available"],
    art: "goat",
    serves: "25–60 guests",
  },

  // ---------- Combos ----------
  {
    slug: "weekend-box-for-6",
    name: "The Weekend Box (for 6)",
    category: "combos",
    short: "2 kg choma + ugali flour + kachumbari + soft drinks + ice.",
    description:
      "2 kg choma ribs & leg (marinated), 2 kg ugali flour, a large kachumbari pack, choma spice, six 500ml soft drinks and a bag of ice.",
    unit: "pack",
    price: 4200,
    leadTime: "Saturday Drop",
    tags: ["Popular"],
    art: "box",
    serves: "6 people",
  },
  {
    slug: "family-feast-for-10",
    name: "Family Feast (for 10)",
    category: "combos",
    short: "3.5 kg choma + 1 kg wet-fry cubes + sides for ten.",
    description:
      "3.5 kg choma ribs & leg, 1 kg wet-fry cubes, 3 kg ugali flour, two kachumbari packs, choma spice, charcoal and ten 500ml soft drinks.",
    unit: "pack",
    price: 7900,
    leadTime: "Saturday Drop",
    art: "box",
    serves: "10 people",
  },
  {
    slug: "office-party-for-20",
    name: "Office Party (for 20)",
    category: "combos",
    short: "7 kg choma, sides, charcoal and drinks for twenty.",
    description:
      "7 kg choma ribs & leg (half marinated), 5 kg ugali flour, four kachumbari packs, choma spice, 10 kg charcoal and twenty 500ml soft drinks.",
    unit: "pack",
    price: 14500,
    leadTime: "Order 3 days ahead",
    tags: ["Corporate"],
    art: "box",
    serves: "20 people",
  },

  // ---------- Breeding stock ----------
  {
    slug: "galla-breeding-does",
    name: "Galla & Galla × Boer Does",
    category: "breeding",
    short: "Hardy, productive does suited to arid and semi-arid areas.",
    description: "Healthy, vet-checked does from our Kitui herd. Ask for current availability, ages and weights, or arrange a farm visit.",
    unit: "animal",
    price: 18000,
    leadTime: "Subject to availability",
    art: "breeding",
    enquiryOnly: true,
  },
  {
    slug: "galla-boer-bucks",
    name: "Galla × Boer Bucks",
    category: "breeding",
    short: "Breeding bucks to improve growth and meat yield.",
    description: "Selected bucks for upgrading your herd. Ask for current availability and records.",
    unit: "animal",
    price: 25000,
    leadTime: "Subject to availability",
    art: "breeding",
    enquiryOnly: true,
  },

  // ---------- Extras (also used in the upsell drawer) ----------
  {
    slug: "kachumbari-pack",
    name: "Kachumbari Pack",
    category: "extras",
    short: "Fresh tomato, onion, dhania and chilli on the side.",
    description: "Freshly chopped kachumbari for 4–6 people. Packed separately to stay crisp.",
    unit: "pack",
    price: 250,
    leadTime: "Saturday Drop",
    art: "kachumbari",
    upsell: true,
  },
  {
    slug: "choma-spice",
    name: "Kilele Choma Salt & Spice",
    category: "extras",
    short: "Our house blend for the perfect crust.",
    description: "Coarse salt with a blend of spices for rubbing meat before and after grilling. 200 g jar.",
    unit: "item",
    price: 300,
    leadTime: "Saturday Drop",
    art: "spice",
    upsell: true,
  },
  {
    slug: "charcoal-5kg",
    name: "Charcoal (5 kg)",
    category: "extras",
    short: "Enough for a 2–3 kg choma session.",
    description: "Dense charcoal for a steady, even fire.",
    unit: "item",
    price: 400,
    leadTime: "Saturday Drop",
    art: "charcoal",
    upsell: true,
  },
  {
    slug: "soft-drinks-6",
    name: "Soft Drinks (6 × 500ml)",
    category: "extras",
    short: "Assorted sodas and juices, chilled on request.",
    description: "Six assorted 500ml soft drinks. Tell us your preferences in the order notes.",
    unit: "pack",
    price: 600,
    leadTime: "Saturday Drop",
    art: "soda",
    upsell: true,
  },
];

/** Photos and videos for each product (file names match the product). */
const media: Record<string, Pick<Product, "images" | "video">> = {
  "choma-ribs-and-leg": { images: ["/images/market/choma1.webp", "/images/market/choma2.webp", "/images/market/choma3.webp", "/images/market/goat-limb.webp"], video: videos.chomaBox },
  "tumbukiza-wet-fry-cubes": { images: ["/images/market/tumbukiza1.webp", "/images/market/tumbukiza.webp"], video: videos.tumbukiza },
  "minced-mbuzi": { images: ["/images/market/mincedmeat2.webp", "/images/market/mincedmeat.webp", "/images/market/mincedmeat1.webp"] },
  "mutura-and-soup-pack": { images: ["/images/market/mutura1.webp", "/images/market/mutura.webp"] },
  "whole-galla-mbuzi": { images: ["/images/price-list/whole-goat.webp", "/images/farm/galla-goats.webp", "/images/market/goat-limb.webp"] },
  "weekend-box-for-6": { images: ["/images/market/choma4.webp", "/images/market/kachumbari.webp"], video: videos.chomaBox },
  "family-feast-for-10": { images: ["/images/market/choma3.webp", "/images/market/kachumbari1.webp"], video: videos.chomaBox },
  "office-party-for-20": { images: ["/images/market/choma2.webp", "/images/market/soft-drink.webp"], video: videos.chomaBox },
  "galla-breeding-does": { images: ["/images/farm/does.webp", "/images/farm/img2.webp", "/images/farm/affordable.webp", "/images/farm/kid.webp"], video: videos.does },
  "galla-boer-bucks": { images: ["/images/farm/buck2.webp", "/images/farm/buck.webp", "/images/farm/buck1.webp", "/images/farm/goat-breed.webp"], video: videos.does2 },
  "kachumbari-pack": { images: ["/images/market/kachumbari.webp", "/images/market/kachumbari1.webp"] },
  "choma-spice": { images: ["/images/market/choma-spices.webp"] },
  "charcoal-5kg": { images: ["/images/market/charcoal.webp"] },
  "soft-drinks-6": { images: ["/images/market/soft-drink.webp"] },
};
for (const p of products) Object.assign(p, media[p.slug] ?? {});

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const byCategory = (id: CategoryId) => products.filter((p) => p.category === id);
export const upsells = () => products.filter((p) => p.upsell);
export const categoryName = (id: CategoryId) => categories.find((c) => c.id === id)?.name ?? id;

export function unitLabel(p: Pick<Product, "unit">) {
  switch (p.unit) {
    case "kg":
      return "per kg";
    case "goat":
      return "from";
    case "animal":
      return "from";
    case "pack":
      return "per pack";
    default:
      return "each";
  }
}
