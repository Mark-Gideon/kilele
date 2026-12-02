import { zones, zoneFee, orderRules } from "@/config/site";

/** A line in the cart. Everything needed to price and describe it. */
export type CartLine = {
  id: string; // unique per configuration
  slug: string;
  name: string;
  unitPrice: number; // final price per unit (kg/pack/goat) incl. preparation extras
  quantity: number; // kg for per-kg items, count otherwise
  unit: "kg" | "pack" | "goat" | "animal" | "item";
  options?: Record<string, string>;
  /** For whole goats: deposit percentage payable now. */
  depositPercent?: number;
};

export type OrderInput = {
  lines: CartLine[];
  zoneId: string;
  slot: string;
  name: string;
  phone: string;
  location: string;
  notes?: string;
  payMethod: "mpesa" | "whatsapp";
  clubCode?: string;
};

/** Human-readable option values (hides internal *Id keys). */
export const visibleOptions = (options?: Record<string, string>) =>
  Object.entries(options ?? {})
    .filter(([k, v]) => v && !k.endsWith("Id"))
    .map(([, v]) => v);

export const lineTotal = (l: CartLine) => l.unitPrice * l.quantity;

export function totals(lines: CartLine[], zoneId?: string, discountPercent = 0) {
  const subtotal = lines.reduce((s, l) => s + lineTotal(l), 0);
  const discount = Math.round((subtotal * discountPercent) / 100);
  const zone = zones.find((z) => z.id === zoneId);
  const delivery = zoneFee(zone, subtotal - discount);
  const total = subtotal - discount + delivery;
  // Amount payable now: deposits for whole goats, full price for the rest.
  const dueNow =
    lines.reduce((s, l) => s + (l.depositPercent ? Math.round((lineTotal(l) * l.depositPercent) / 100) : lineTotal(l)), 0) -
    discount +
    delivery;
  return { subtotal, discount, delivery, total, dueNow: Math.max(dueNow, 0), zone };
}

export function describeLine(l: CartLine) {
  const qty = l.unit === "kg" ? `${l.quantity} kg` : `${l.quantity} ×`;
  const opts = visibleOptions(l.options).join(", ");
  return `${qty} ${l.name}${opts ? ` (${opts})` : ""}`;
}

export function orderSummaryText(o: OrderInput, orderNo?: string, discountPercent = 0) {
  const t = totals(o.lines, o.zoneId, discountPercent);
  const lines = o.lines.map((l) => `• ${describeLine(l)}`).join("\n");
  return [
    `Hello Kilele Farms Market! I'd like to order${orderNo ? ` (ref ${orderNo})` : ""}:`,
    lines,
    ``,
    `Delivery: ${t.zone?.name ?? "—"} · ${o.slot}`,
    `Location: ${o.location}`,
    `Name: ${o.name} · Phone: ${o.phone}`,
    o.notes ? `Notes: ${o.notes}` : "",
    t.discount ? `Mbuzi Club discount: -KES ${t.discount.toLocaleString("en-KE")}` : "",
    `Estimated total: KES ${t.total.toLocaleString("en-KE")}`,
    orderRules.weightNote,
  ]
    .filter((x) => x !== "")
    .join("\n");
}

export const makeOrderNo = () =>
  "KL" + Date.now().toString(36).toUpperCase().slice(-6) + Math.floor(Math.random() * 90 + 10);
