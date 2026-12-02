import type { Metadata } from "next";
import { OrderStatus } from "@/components/OrderStatus";
import { TraceCard } from "@/components/TraceCard";

export const metadata: Metadata = { title: "Order status", robots: { index: false } };
export const dynamic = "force-dynamic";

export default function OrderPage({ params }: { params: { id: string } }) {
  return (
    <div className="container grid gap-8 py-12 lg:grid-cols-[1.3fr_1fr]">
      <OrderStatus orderNo={params.id} />
      <TraceCard compact />
    </div>
  );
}
