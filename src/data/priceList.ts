/**
 * BUTCHERY PRICE LIST — DRAFT PRICES (KES)
 * Images live in /public/images/price-list (names match each item).
 * `productSlug` links an item to its full product page where one exists;
 * other items are ordered on WhatsApp.
 */

export type PriceItem = {
  id: string;
  name: string;
  swahili?: string;
  unit: "per kg" | "each" | "from";
  price: number;
  image: string;
  group: "Goat" | "Lamb & mutton";
  productSlug?: string;
};

export const priceList: PriceItem[] = [
  { id: "goat-ribs", name: "Goat ribs", swahili: "mbavu", unit: "per kg", price: 1100, image: "/images/price-list/goat-lamb-ribs.webp", group: "Goat", productSlug: "choma-ribs-and-leg" },
  { id: "goat-leg-chops", name: "Goat leg chops", unit: "per kg", price: 1150, image: "/images/price-list/goat-leg-chops.webp", group: "Goat" },
  { id: "goat-shoulder", name: "Goat shoulder", unit: "per kg", price: 1000, image: "/images/price-list/goat-shoulder.webp", group: "Goat", productSlug: "tumbukiza-wet-fry-cubes" },
  { id: "goat-liver", name: "Goat liver", swahili: "maini", unit: "per kg", price: 800, image: "/images/price-list/goat-lamb-liver.webp", group: "Goat" },
  { id: "goat-matumbo", name: "Goat matumbo (tripe)", swahili: "matumbo", unit: "per kg", price: 600, image: "/images/price-list/goat-matumbo.webp", group: "Goat", productSlug: "mutura-and-soup-pack" },
  { id: "goat-trotters", name: "Goat trotters", swahili: "makongoro", unit: "per kg", price: 500, image: "/images/price-list/goat-trotters.webp", group: "Goat" },
  { id: "whole-goat", name: "Whole goat", swahili: "mbuzi mzima", unit: "from", price: 16500, image: "/images/price-list/whole-goat.webp", group: "Goat", productSlug: "whole-galla-mbuzi" },
  { id: "mutton-mince", name: "Mutton mince", unit: "per kg", price: 950, image: "/images/price-list/mutton-mince-per-kg.webp", group: "Lamb & mutton", productSlug: "minced-mbuzi" },
  { id: "lamb-leg", name: "Lamb leg", unit: "per kg", price: 1200, image: "/images/price-list/lamb-leg.webp", group: "Lamb & mutton" },
  { id: "lamb-leg-chops", name: "Lamb leg chops", unit: "per kg", price: 1250, image: "/images/price-list/lamb-leg-chops.webp", group: "Lamb & mutton" },
  { id: "lamb-loin-chops", name: "Lamb loin chops", unit: "per kg", price: 1350, image: "/images/price-list/lamb-loin-chops.webp", group: "Lamb & mutton" },
];
