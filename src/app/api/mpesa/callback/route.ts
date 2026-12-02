import { NextResponse } from "next/server";
import { getOrderByCheckout, updateOrder } from "@/lib/store";
import { supabaseAdmin } from "@/lib/supabase";

export const dynamic = "force-dynamic";

/**
 * Safaricom calls this URL after the customer enters (or cancels) their PIN.
 * Set MPESA_CALLBACK_URL to https://your-domain/api/mpesa/callback?token=<MPESA_CALLBACK_SECRET>
 * so random requests can't mark orders as paid.
 */
type CallbackItem = { Name: string; Value?: string | number };
type StkCallback = {
  MerchantRequestID: string;
  CheckoutRequestID: string;
  ResultCode: number;
  ResultDesc: string;
  CallbackMetadata?: { Item: CallbackItem[] };
};

export async function POST(req: Request) {
  const token = new URL(req.url).searchParams.get("token");
  if (!process.env.MPESA_CALLBACK_SECRET || token !== process.env.MPESA_CALLBACK_SECRET) {
    return NextResponse.json({ ResultCode: 1, ResultDesc: "Unauthorized" }, { status: 401 });
  }

  let cb: StkCallback | undefined;
  try {
    const body = await req.json();
    cb = body?.Body?.stkCallback;
  } catch {
    /* fall through */
  }
  if (!cb) return NextResponse.json({ ResultCode: 1, ResultDesc: "Bad payload" }, { status: 400 });

  const meta = Object.fromEntries((cb.CallbackMetadata?.Item ?? []).map((i) => [i.Name, i.Value]));

  // Keep a raw record for reconciliation.
  const db = supabaseAdmin();
  if (db) {
    await db.from("payments").insert({
      checkout_request_id: cb.CheckoutRequestID,
      result_code: cb.ResultCode,
      result_desc: cb.ResultDesc,
      amount: meta.Amount ?? null,
      receipt: meta.MpesaReceiptNumber ?? null,
      phone: meta.PhoneNumber ? String(meta.PhoneNumber) : null,
      raw: cb,
    });
  }

  if (cb.ResultCode === 0) {
    // Find the order to decide between deposit and full payment.
    const o = await getOrderByCheckout(cb.CheckoutRequestID);
    const status: "paid" | "deposit_paid" = o && o.due_now < o.total ? "deposit_paid" : "paid";
    await updateOrder({ checkout_request_id: cb.CheckoutRequestID }, { status, mpesa_receipt: String(meta.MpesaReceiptNumber ?? "") });
  } else {
    await updateOrder({ checkout_request_id: cb.CheckoutRequestID }, { status: "payment_failed", payment_message: cb.ResultDesc });
  }

  // Safaricom expects a 200 with this shape.
  return NextResponse.json({ ResultCode: 0, ResultDesc: "Accepted" });
}
