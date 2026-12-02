import { NextResponse } from "next/server";
import { features } from "@/config/site";
import { normalisePhone } from "@/lib/format";
import { DRINKS_COOKIE, makeSession, signIn } from "@/lib/drinksAuth";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!features.drinksEnabled) return NextResponse.json({ error: "Not available." }, { status: 404 });
  const b = (await req.json().catch(() => ({}))) as Record<string, string>;
  const phone = normalisePhone(b.phone ?? "");
  const pin = String(b.pin ?? "");
  if (!phone || !/^\d{4,6}$/.test(pin)) return NextResponse.json({ error: "Enter your phone number and PIN." }, { status: 400 });

  const result = await signIn(phone, pin);
  if (result === "invalid") return NextResponse.json({ error: "Phone number or PIN is incorrect." }, { status: 401 });
  if (result === "pending") return NextResponse.json({ error: "Your account is awaiting ID verification. We'll WhatsApp you once approved." }, { status: 403 });
  if (result === "rejected") return NextResponse.json({ error: "This account can't access the drinks section." }, { status: 403 });

  const s = makeSession(phone);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(DRINKS_COOKIE, s.value, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", maxAge: s.maxAge, path: "/" });
  return res;
}
