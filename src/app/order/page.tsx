import type { Metadata } from "next";
import { OrderLookup } from "@/components/OrderStatus";

export const metadata: Metadata = { title: "Track your order", robots: { index: false } };

export default function OrderLookupPage() {
  return (
    <div className="container max-w-xl py-14">
      <h1 className="text-4xl font-bold">Track your order</h1>
      <p className="mt-2 text-muted">Enter the order number from your confirmation (e.g. KL4F9Z2A31).</p>
      <OrderLookup />
    </div>
  );
}
