import { NextResponse } from "next/server";
import { isDrinkSlug, verifyLine } from "@/lib/pricing";
import { verifiedDrinksPhone } from "@/lib/drinksAuth";
import { describeLine, makeOrderNo, orderSummaryText, totals, type CartLine, type OrderInput } from "@/lib/order";
import { normalisePhone } from "@/lib/format";
import { waLink } from "@/lib/whatsapp";
import { clubOffer, features, timeSlots, zones } from "@/config/site";
import { currentBatch } from "@/data/batches";
import { hasPreviousOrder, isClubMember, saveOrder, updateOrder } from "@/lib/store";
import { mpesaConfigured, stkPush } from "@/lib/mpesa";
import { supabaseAdmin } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!features.shopLive) return NextResponse.json({ error: "Online ordering opens soon. Join the Mbuzi Club!" }, { status: 403 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // ---- Validate input -------------------------------------------------
  const phone = normalisePhone(String(body.phone ?? ""));
  const name = String(body.name ?? "").trim().slice(0, 80);
  const location = String(body.location ?? "").trim().slice(0, 300);
  const notes = String(body.notes ?? "").trim().slice(0, 500);
  const zoneId = String(body.zoneId ?? "");
  const slot = String(body.slot ?? "");
  const payMethod = body.payMethod === "whatsapp" ? "whatsapp" : "mpesa";

  if (!phone || !name || !location) return NextResponse.json({ error: "Name, phone and location are required." }, { status: 400 });
  if (!zones.some((z) => z.id === zoneId)) return NextResponse.json({ error: "Please choose a delivery zone." }, { status: 400 });
  if (!timeSlots.includes(slot)) return NextResponse.json({ error: "Please choose a time slot." }, { status: 400 });

  const rawLines = Array.isArray(body.lines) ? (body.lines as CartLine[]).slice(0, 40) : [];
  const lines = rawLines.map(verifyLine).filter((l): l is CartLine => l !== null);
  if (!lines.length || lines.length !== rawLines.length) {
    return NextResponse.json({ error: "Some items in your cart are no longer available. Please refresh and try again." }, { status: 400 });
  }

  // ---- Restricted drinks: verified, signed-in adults only ----------------
  const hasDrinks = lines.some((l) => isDrinkSlug(l.slug));
  if (hasDrinks) {
    const verifiedPhone = verifiedDrinksPhone();
    if (!features.drinksEnabled) return NextResponse.json({ error: "Drinks are not available for online orders." }, { status: 403 });
    if (!verifiedPhone || verifiedPhone !== phone) {
      return NextResponse.json(
        { error: "Drinks can only be ordered by a signed-in, age-verified account, using that account's phone number. Please sign in to the Drinks section." },
        { status: 403 }
      );
    }
  }

  // ---- Club discount: only for members, first order only ----------------
  // Without a database (local dev), trust the browser's flag.
  let discountPct = 0;
  if (body.clubMember) {
    const verified = supabaseAdmin() ? (await isClubMember(phone)) && !(await hasPreviousOrder(phone)) : true;
    if (verified) discountPct = clubOffer.rewardPercent;
  }

  const t = totals(lines, zoneId, discountPct);
  const orderNo = makeOrderNo();
  const orderNotes = hasDrinks ? `[ID CHECK AT DELIVERY — alcohol in order] ${notes}`.trim() : notes;
  const input: OrderInput = { lines, zoneId, slot, name, phone, location, notes: orderNotes, payMethod };
  const summary = lines.map(describeLine).join("; ");
  const whatsappUrl = waLink(orderSummaryText(input, orderNo, discountPct));

  await saveOrder({
    order_no: orderNo,
    status: payMethod === "mpesa" ? "awaiting_payment" : "pending",
    name,
    phone,
    zone_id: zoneId,
    slot,
    location,
    notes: orderNotes,
    pay_method: payMethod,
    lines,
    subtotal: t.subtotal,
    discount: t.discount,
    delivery_fee: t.delivery,
    total: t.total,
    due_now: t.dueNow,
    batch_id: currentBatch().id,
    created_at: new Date().toISOString(),
  });

  // ---- M-Pesa STK Push --------------------------------------------------
  let stk: { ok: boolean; message: string } | undefined;
  if (payMethod === "mpesa") {
    if (!features.mpesaEnabled || !mpesaConfigured()) {
      stk = { ok: false, message: "M-Pesa isn't connected yet (sandbox keys missing). Please confirm your order on WhatsApp." };
    } else {
      try {
        const r = await stkPush({ phone, amount: t.dueNow, reference: orderNo, description: "Kilele order" });
        await updateOrder({ order_no: orderNo }, { checkout_request_id: r.CheckoutRequestID });
        stk = { ok: true, message: r.CustomerMessage || "Enter your M-Pesa PIN to pay" };
      } catch (e) {
        console.error("[mpesa] STK push failed", e);
        stk = { ok: false, message: "We couldn't send the M-Pesa prompt. Please confirm your order on WhatsApp." };
      }
    }
  }

  return NextResponse.json({ orderNo, summary, total: t.total, dueNow: t.dueNow, whatsappUrl, stk });
}
