/**
 * Order + club storage.
 * Uses Supabase when configured; otherwise an in-memory store so the
 * site works on your laptop before the database is set up.
 * (In-memory data disappears when the dev server restarts.)
 */
import { supabaseAdmin } from "@/lib/supabase";
import type { CartLine } from "@/lib/order";

export type OrderStatus =
  | "pending" // placed, awaiting payment/confirmation
  | "awaiting_payment"
  | "deposit_paid"
  | "paid"
  | "payment_failed"
  | "confirmed"
  | "dispatched"
  | "delivered"
  | "cancelled";

export type StoredOrder = {
  order_no: string;
  status: OrderStatus;
  name: string;
  phone: string;
  zone_id: string;
  slot: string;
  location: string;
  notes?: string;
  pay_method: "mpesa" | "whatsapp";
  lines: CartLine[];
  subtotal: number;
  discount: number;
  delivery_fee: number;
  total: number;
  due_now: number;
  batch_id: string;
  checkout_request_id?: string;
  mpesa_receipt?: string;
  payment_message?: string;
  created_at: string;
};

type Mem = { orders: Map<string, StoredOrder>; club: Map<string, { phone: string; referral_code: string }> };
const g = globalThis as unknown as { __kileleMem?: Mem };
const mem: Mem = (g.__kileleMem ??= { orders: new Map(), club: new Map() });

export async function saveOrder(o: StoredOrder) {
  const db = supabaseAdmin();
  if (!db) {
    mem.orders.set(o.order_no, o);
    console.info("[orders] saved in memory (Supabase not configured):", o.order_no);
    return;
  }
  const { error } = await db.from("orders").insert(o);
  if (error) throw new Error(`Could not save order: ${error.message}`);
}

export async function getOrder(orderNo: string): Promise<StoredOrder | null> {
  const db = supabaseAdmin();
  if (!db) return mem.orders.get(orderNo) ?? null;
  const { data } = await db.from("orders").select("*").eq("order_no", orderNo).maybeSingle();
  return (data as StoredOrder) ?? null;
}

export async function getOrderByCheckout(checkoutRequestId: string): Promise<StoredOrder | null> {
  const db = supabaseAdmin();
  if (!db) return [...mem.orders.values()].find((o) => o.checkout_request_id === checkoutRequestId) ?? null;
  const { data } = await db.from("orders").select("*").eq("checkout_request_id", checkoutRequestId).maybeSingle();
  return (data as StoredOrder) ?? null;
}

export async function updateOrder(match: { order_no?: string; checkout_request_id?: string }, patch: Partial<StoredOrder>) {
  const db = supabaseAdmin();
  if (!db) {
    for (const o of mem.orders.values()) {
      if ((match.order_no && o.order_no === match.order_no) || (match.checkout_request_id && o.checkout_request_id === match.checkout_request_id)) {
        Object.assign(o, patch);
      }
    }
    return;
  }
  let q = db.from("orders").update(patch);
  if (match.order_no) q = q.eq("order_no", match.order_no);
  if (match.checkout_request_id) q = q.eq("checkout_request_id", match.checkout_request_id);
  const { error } = await q;
  if (error) throw new Error(error.message);
}

export async function isClubMember(phone: string): Promise<boolean> {
  const db = supabaseAdmin();
  if (!db) return mem.club.has(phone);
  const { data } = await db.from("club_members").select("phone").eq("phone", phone).maybeSingle();
  return Boolean(data);
}

export async function hasPreviousOrder(phone: string): Promise<boolean> {
  const db = supabaseAdmin();
  if (!db) return [...mem.orders.values()].some((o) => o.phone === phone && o.status !== "payment_failed");
  const { count } = await db.from("orders").select("order_no", { count: "exact", head: true }).eq("phone", phone).neq("status", "payment_failed");
  return (count ?? 0) > 0;
}

export async function saveClubMember(m: { name?: string; phone: string; neighbourhood: string; referred_by?: string; source?: string }) {
  const referral_code = m.phone.slice(-4) + Math.random().toString(36).slice(2, 6).toUpperCase();
  const db = supabaseAdmin();
  if (!db) {
    const existing = mem.club.get(m.phone);
    if (existing) return existing.referral_code;
    mem.club.set(m.phone, { phone: m.phone, referral_code });
    console.info("[club] new member in memory:", m.phone, m.neighbourhood);
    return referral_code;
  }
  const { data: existing } = await db.from("club_members").select("referral_code").eq("phone", m.phone).maybeSingle();
  if (existing) return existing.referral_code as string;
  const { error } = await db.from("club_members").insert({ ...m, referral_code, consent: true });
  if (error) throw new Error(error.message);
  return referral_code;
}
