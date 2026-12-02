import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { features } from "@/config/site";
import { LEGAL_AGE, verifiedDrinksPhone } from "@/lib/drinksAuth";
import { DrinksAccess } from "@/components/DrinksClient";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Drinks access (18+)", robots: { index: false, follow: false } };

export default function DrinksAccessPage() {
  if (!features.drinksEnabled) notFound();
  if (verifiedDrinksPhone()) redirect("/drinks");
  return (
    <div className="container max-w-2xl py-14">
      <p className="eyebrow">Restricted section</p>
      <h1 className="mt-1 text-4xl font-bold">Drinks are for verified adults only</h1>
      <p className="mt-3 text-muted">
        To see and order spirits, wine and beer you need a Kilele drinks account. We verify your age before you can shop, and our rider checks your ID again at delivery.
      </p>
      <div className="mt-8">
        <DrinksAccess legalAge={LEGAL_AGE} />
      </div>
    </div>
  );
}
