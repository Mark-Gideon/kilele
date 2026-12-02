import { getProduct } from "@/data/products";
import { drinks } from "@/data/drinks";
import { orderRules } from "@/config/site";
import type { CartLine } from "@/lib/order";

/**
 * Price a configured product from the catalogue.
 * Used by the product pages AND re-run on the server when an order is
 * placed, so customers can't change prices in their browser.
 */
export const DRINK_PREFIX = "drink:";
export const isDrinkSlug = (slug: string) => slug.startsWith(DRINK_PREFIX);
export const getDrink = (slug: string) => drinks.find((d) => DRINK_PREFIX + d.slug === slug);

export function unitPriceFor(slug: string, options: Record<string, string> = {}): number | null {
  if (isDrinkSlug(slug)) return getDrink(slug)?.price ?? null;
  const p = getProduct(slug);
  if (!p || p.enquiryOnly) return null;

  if (p.tiers) {
    const tier = p.tiers.find((t) => t.id === options.tierId) ?? p.tiers[0];
    const proc = p.processing?.find((x) => x.id === options.processingId);
    return tier.price + (proc?.extra ?? 0);
  }

  let price = p.price;
  if (p.unit === "kg" && p.preparations) {
    const prep = p.preparations.find((x) => x.id === options.prepId) ?? p.preparations[0];
    price += prep.extraPerKg;
  }
  return price;
}

/** Recompute a cart line from the catalogue (server-side safety). Returns null if invalid. */
export function verifyLine(line: CartLine): CartLine | null {
  if (isDrinkSlug(line.slug)) {
    const d = getDrink(line.slug);
    const q = Number(line.quantity);
    if (!d || !Number.isInteger(q) || q <= 0 || q > 48) return null;
    return { id: line.id, slug: line.slug, name: `${d.name} ${d.sizeMl >= 1000 && d.category !== "beer" && d.category !== "cider" ? d.sizeMl / 1000 + "L" : d.sizeMl + "ml"}`, unit: "item", unitPrice: d.price, quantity: q };
  }
  const p = getProduct(line.slug);
  const unitPrice = unitPriceFor(line.slug, line.options ?? {});
  if (!p || unitPrice === null) return null;
  const qty = Number(line.quantity);
  if (!Number.isFinite(qty) || qty <= 0 || qty > 200) return null;
  return {
    ...line,
    name: p.name,
    unit: p.unit,
    unitPrice,
    quantity: qty,
    // Only the official deposit rate is accepted; anything else means "pay in full".
    depositPercent:
      p.category === "whole-goat" && line.depositPercent === orderRules.wholeGoatDepositPercent ? orderRules.wholeGoatDepositPercent : undefined,
  };
}
