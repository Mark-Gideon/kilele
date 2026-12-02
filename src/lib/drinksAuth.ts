/**
 * RESTRICTED DRINKS ACCESS (server-only)
 * ------------------------------------------------------------
 * Built around the Nairobi High Court interim orders of 9 Nov 2026:
 *  - alcohol is listed only in a separate, access-restricted section;
 *  - access needs secure authentication (phone + PIN here) AND
 *    verification that the customer is of legal age;
 *  - age is verified before any transaction;
 *  - the rider independently checks ID at handover (flagged on the order).
 *
 * AGE_VERIFICATION_MODE:
 *  - "manual" (default): staff check the ID details and approve the account
 *    (set status = 'verified' in Supabase) before the customer can shop.
 *  - "dev": instant approval for local testing ONLY. Never use in production.
 * For production, consider integrating an ID-verification provider and get
 * legal advice — this code is a starting point, not a compliance guarantee.
 */
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { supabaseAdmin } from "@/lib/supabase";

export const DRINKS_COOKIE = "kilele_drinks";
export const LEGAL_AGE = Number(process.env.LEGAL_DRINKING_AGE ?? 18);
const SESSION_HOURS = 12;

type Account = {
  phone: string;
  full_name: string;
  dob: string;
  id_number_last4: string;
  pin_hash: string;
  status: "pending" | "verified" | "rejected";
  created_at: string;
};

const g = globalThis as unknown as { __kileleDrinks?: Map<string, Account> };
const mem = (g.__kileleDrinks ??= new Map());

function secret() {
  const s = process.env.DRINKS_SESSION_SECRET;
  if (!s && process.env.NODE_ENV === "production") throw new Error("DRINKS_SESSION_SECRET is required in production");
  return s ?? "dev-only-secret-change-me";
}

export function ageOn(dobIso: string, on = new Date()): number {
  const d = new Date(dobIso + "T00:00:00");
  let age = on.getFullYear() - d.getFullYear();
  const m = on.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && on.getDate() < d.getDate())) age--;
  return age;
}

export function hashPin(pin: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(pin, salt, 32).toString("hex");
  return `${salt}:${hash}`;
}

function checkPin(pin: string, stored: string) {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const test = scryptSync(pin, salt, 32);
  return timingSafeEqual(test, Buffer.from(hash, "hex"));
}

export async function findAccount(phone: string): Promise<Account | null> {
  const db = supabaseAdmin();
  if (!db) return mem.get(phone) ?? null;
  const { data } = await db.from("drinks_accounts").select("*").eq("phone", phone).maybeSingle();
  return (data as Account) ?? null;
}

export async function createAccount(a: Omit<Account, "status" | "created_at">): Promise<Account["status"]> {
  const status: Account["status"] = process.env.AGE_VERIFICATION_MODE === "dev" ? "verified" : "pending";
  const row: Account = { ...a, status, created_at: new Date().toISOString() };
  const db = supabaseAdmin();
  if (!db) {
    mem.set(a.phone, row);
    return status;
  }
  const { error } = await db.from("drinks_accounts").insert(row);
  if (error) throw new Error(error.message);
  return status;
}

export async function signIn(phone: string, pin: string): Promise<"ok" | "pending" | "invalid" | "rejected"> {
  const a = await findAccount(phone);
  if (!a || !checkPin(pin, a.pin_hash)) return "invalid";
  if (a.status === "pending") return "pending";
  if (a.status === "rejected") return "rejected";
  if (ageOn(a.dob) < LEGAL_AGE) return "rejected";
  return "ok";
}

/** Signed session value: phone|expiry|signature */
export function makeSession(phone: string) {
  const exp = Date.now() + SESSION_HOURS * 3600 * 1000;
  const payload = `${phone}|${exp}`;
  const sig = createHmac("sha256", secret()).update(payload).digest("hex");
  return { value: `${payload}|${sig}`, maxAge: SESSION_HOURS * 3600 };
}

export function readSession(value?: string): string | null {
  if (!value) return null;
  const [phone, exp, sig] = value.split("|");
  if (!phone || !exp || !sig) return null;
  const expected = createHmac("sha256", secret()).update(`${phone}|${exp}`).digest("hex");
  if (sig.length !== expected.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  if (Number(exp) < Date.now()) return null;
  return phone;
}

/** Returns the verified phone number for this request, or null. */
export function verifiedDrinksPhone(): string | null {
  return readSession(cookies().get(DRINKS_COOKIE)?.value);
}
