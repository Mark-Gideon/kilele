/**
 * SINGLE SOURCE OF TRUTH
 * ------------------------------------------------------------
 * Phone numbers, hours, delivery zones, cut-offs and feature
 * switches live here. Every page reads from this file, so the
 * details can never disagree across the site.
 *
 * DRAFT VALUES: replace the placeholders before launch.
 * Later these can move into the Supabase `settings` / `zones`
 * tables so they are editable from an admin dashboard.
 */

export const site = {
  name: "Kilele Group",
  legalName: "Kilele Group Limited",
  domain: "kilelegroup.co.ke",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://kilelegroup.co.ke",
  tagline: "Reaching the peak in technology, farming and leisure.",
  description:
    "Kilele Group: authentic Kitui Galla mbuzi delivered fresh across Nairobi, the upcoming Kilele Gardens choma lounge, and websites and business systems by Kilele Systems.",

  // TODO before launch: real numbers and emails
  phone: "+254 700 000 000",
  phoneHref: "tel:+254700000000",
  whatsapp: "254700000000", // international format, no +
  email: "hello@kilelegroup.co.ke",
  emails: {
    market: "orders@kilelegroup.co.ke",
    gardens: "gardens@kilelegroup.co.ke",
    systems: "systems@kilelegroup.co.ke",
  },

  hours: "Mon–Sat 8:00am – 7:00pm · Sun 10:00am – 4:00pm",
  farmLocation: "Kitui County, Kenya",
  serviceAreasShort: ["Ruaka", "Kiambu Road", "Utawala", "Greater Nairobi"],

  social: {
    instagram: "https://instagram.com/kilelegroupke",
    tiktok: "https://tiktok.com/@kilelegroupke",
    facebook: "https://facebook.com/kilelegroupke",
    linkedin: "https://linkedin.com/company/kilelegroupke",
    x: "https://x.com/kilelegroupke",
  },

  currency: "KES",
} as const;

/** Feature switches. Flip these as the business grows. */
export const features = {
  /** Online ordering. false = "preview mode": prices shown, "Join the club" instead of Add to cart. */
  shopLive: process.env.NEXT_PUBLIC_SHOP_LIVE !== "false",

  /**
   * Drinks section (spirits, wine, beer, etc.).
   * Keep OFF in production until Kilele holds the required licences and
   * complies with the Nov 2026 High Court orders for Nairobi (restricted
   * section, verified age before purchase, ID check at delivery).
   */
  drinksEnabled: process.env.NEXT_PUBLIC_DRINKS_ENABLED === "true",

  /** Kilele Gardens is open to the public (menu, bookings). */
  gardensOpen: false,

  /** QR table ordering at the lounge (/table/[number]). Phase 3. */
  tableOrdering: false,

  /** M-Pesa STK Push. Uses Daraja sandbox until a Till/Paybill is live. */
  mpesaEnabled: true,
} as const;

/** Mbuzi Club pre-launch offer (draft). */
export const clubOffer = {
  headline: "Join the Kitui Mbuzi Club",
  reward: "10% off your first order",
  rewardPercent: 10,
  neighbourhoods: ["Ruaka", "Kiambu Road", "Utawala", "Other Nairobi area", "Outside Nairobi"],
} as const;

/** Order rules. */
export const orderRules = {
  dropDay: "Saturday",
  cutoffText: "Order by Thursday 6:00pm for Saturday delivery",
  wholeGoatDepositPercent: 50,
  wholeGoatNoticeDays: 3,
  depositRefundableHours: 72,
  weightNote:
    "Meat is priced per kg. We charge the estimated weight now and confirm the exact weight after cutting. Any difference is refunded or requested before dispatch.",
} as const;

export type Zone = {
  id: string;
  name: string;
  areas: string[];
  fee: number;
  freeAbove?: number;
  promise: string;
};

/** Delivery zones (draft fees from the blueprint — adjust before launch). */
export const zones: Zone[] = [
  {
    id: "zone-a",
    name: "Zone A — Core hubs",
    areas: ["Ruaka", "Kiambu Road", "Ridgeways", "Utawala", "Eastern Bypass"],
    fee: 250,
    freeAbove: 3500,
    promise: "Saturday, in your chosen time slot",
  },
  {
    id: "zone-b",
    name: "Zone B — Greater Nairobi",
    areas: ["Westlands", "Parklands", "Kilimani", "Thika Road"],
    fee: 450,
    promise: "Saturday, in your chosen time slot",
  },
  {
    id: "pickup",
    name: "Pickup",
    areas: ["Collect from our butchery / lounge (once open)"],
    fee: 0,
    promise: "Collect on Saturday",
  },
];

export const timeSlots = [
  "Saturday 8:00am – 11:00am",
  "Saturday 11:00am – 2:00pm",
  "Saturday 2:00pm – 5:00pm",
  "Saturday 5:00pm – 7:00pm",
];

export function zoneFee(zone: Zone | undefined, subtotal: number): number {
  if (!zone) return 0;
  if (zone.freeAbove && subtotal >= zone.freeAbove) return 0;
  return zone.fee;
}
