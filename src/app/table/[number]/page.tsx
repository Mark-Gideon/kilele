import type { Metadata } from "next";
import Link from "next/link";
import { features } from "@/config/site";

export const metadata: Metadata = { title: "Table ordering", robots: { index: false } };

/**
 * PHASE 3 — QR table ordering at Kilele Chill Spot.
 * Each table gets a QR code pointing to /table/<number>. When the lounge opens,
 * this page will show the lounge menu from the same catalogue and send the order
 * (with the table number) to the kitchen, paid by M-Pesa STK Push.
 */
export default function TablePage({ params }: { params: { number: string } }) {
  const table = params.number.replace(/\D/g, "").slice(0, 3) || "?";
  if (!features.tableOrdering) {
    return (
      <div className="container max-w-xl py-20 text-center">
        <p className="eyebrow">Table {table}</p>
        <h1 className="mt-2 text-3xl font-bold">Table ordering is coming soon</h1>
        <p className="mt-3 text-muted">Kilele Chill Spot hasn&apos;t opened yet. Join the invite list to be there on day one.</p>
        <Link href="/chill-spot#invite" className="btn-primary mt-6">Get an invite</Link>
      </div>
    );
  }
  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold">Table {table}</h1>
      <p className="mt-2 text-muted">Lounge menu goes here (Phase 3).</p>
    </div>
  );
}
