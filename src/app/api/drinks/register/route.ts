import { NextResponse } from "next/server";
import { features } from "@/config/site";
import { normalisePhone } from "@/lib/format";
import { DRINKS_COOKIE, LEGAL_AGE, ageOn, createAccount, findAccount, hashPin, makeSession } from "@/lib/drinksAuth";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!features.drinksEnabled) return NextResponse.json({ error: "Not available." }, { status: 404 });
  const b = (await req.json().catch(() => ({}))) as Record<string, string>;

  const phone = normalisePhone(b.phone ?? "");
  const fullName = String(b.fullName ?? "").trim().slice(0, 100);
  const dob = String(b.dob ?? "");
  const idNumber = String(b.idNumber ?? "").replace(/\s/g, "");
  const pin = String(b.pin ?? "");

  if (!phone || !fullName || !/^\d{4}-\d{2}-\d{2}$/.test(dob) || !/^\d{6,10}$/.test(idNumber) || !/^\d{4,6}$/.test(pin) || b.declaration !== "yes") {
    return NextResponse.json({ error: "Please complete every field. PIN must be 4–6 digits; ID number 6–10 digits." }, { status: 400 });
  }
  if (ageOn(dob) < LEGAL_AGE) {
    return NextResponse.json({ error: `Sorry — you must be ${LEGAL_AGE} or older to access the drinks section.` }, { status: 403 });
  }
  if (await findAccount(phone)) {
    return NextResponse.json({ error: "An account already exists for this number. Please sign in." }, { status: 409 });
  }

  // Store only the last 4 digits of the ID number; staff verify against the
  // physical ID when approving and the rider checks ID again at delivery.
  const status = await createAccount({
    phone,
    full_name: fullName,
    dob,
    id_number_last4: idNumber.slice(-4),
    pin_hash: hashPin(pin),
  });

  const res = NextResponse.json({ status });
  if (status === "verified") {
    const s = makeSession(phone);
    res.cookies.set(DRINKS_COOKIE, s.value, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", maxAge: s.maxAge, path: "/" });
  }
  return res;
}
