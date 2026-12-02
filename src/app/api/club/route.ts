import { NextResponse } from "next/server";
import { normalisePhone } from "@/lib/format";
import { clubOffer } from "@/config/site";
import { saveClubMember } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const phone = normalisePhone(String(body.phone ?? ""));
  if (!phone) return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });

  const hood = String(body.neighbourhood ?? "");
  const neighbourhood = (clubOffer.neighbourhoods as readonly string[]).includes(hood) ? hood : "Other Nairobi area";

  try {
    const referralCode = await saveClubMember({
      name: String(body.name ?? "").trim().slice(0, 60) || undefined,
      phone,
      neighbourhood,
      referred_by: body.ref ? String(body.ref).slice(0, 20) : undefined,
      source: String(body.source ?? "site").slice(0, 30),
    });
    return NextResponse.json({ ok: true, referralCode });
  } catch (e) {
    console.error("[club] signup failed", e);
    return NextResponse.json({ error: "Could not join right now. Please try again or WhatsApp us." }, { status: 500 });
  }
}
