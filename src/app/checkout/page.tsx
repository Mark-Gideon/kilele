import type { Metadata } from "next";
import { CheckoutForm } from "@/components/CheckoutForm";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <div className="container py-12">
      <h1 className="mb-8 text-4xl font-bold">Checkout</h1>
      <CheckoutForm />
    </div>
  );
}
