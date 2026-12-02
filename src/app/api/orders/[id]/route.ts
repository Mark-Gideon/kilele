import { NextResponse } from "next/server";
import { getOrder } from "@/lib/store";
import { describeLine } from "@/lib/order";

export const dynamic = "force-dynamic";

/** Public order status. Returns no phone number or address. */
export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const id = params.id.slice(0, 20);
  const o = await getOrder(id);
  if (!o) return NextResponse.json({ error: "Order not found" }, { status: 404 });
  return NextResponse.json({
    orderNo: o.order_no,
    status: o.status,
    paymentMessage: o.payment_message,
    items: o.lines.map(describeLine),
    total: o.total,
    dueNow: o.due_now,
    slot: o.slot,
    batchId: o.batch_id,
    createdAt: o.created_at,
  });
}
