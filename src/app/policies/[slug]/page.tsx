import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { orderRules, site, zones } from "@/config/site";
import { kes } from "@/lib/format";

/**
 * DRAFT POLICIES — have them reviewed by an advocate before launch.
 */
const policies: Record<string, { title: string; body: string[] }> = {
  delivery: {
    title: "Delivery & refunds",
    body: [
      "## Saturday Drops",
      `We sell fresh meat in weekly batches. ${orderRules.cutoffText}. We deliver on Saturday in the time slot you choose.`,
      "## Delivery zones and fees",
      ...zones.map((z) => `${z.name}: ${z.areas.join(", ")} — ${z.fee === 0 ? "free" : kes(z.fee)}${z.freeAbove ? `, free above ${kes(z.freeAbove)}` : ""}.`),
      "Outside these areas we quote delivery on WhatsApp before you pay.",
      "## Weight and pricing",
      orderRules.weightNote,
      "## Whole goats and deposits",
      `Whole goats need at least ${orderRules.wholeGoatNoticeDays} days' notice. A ${orderRules.wholeGoatDepositPercent}% M-Pesa deposit secures your goat and date. The deposit is refundable if you cancel at least ${orderRules.depositRefundableHours} hours before slaughter. After that, the goat has been prepared for you and the deposit is not refundable.`,
      "## Quality promise",
      "If anything is wrong with your order, tell us within 24 hours of delivery on WhatsApp with photos. We will replace the item or refund you.",
      "## Alcohol",
      "Where alcoholic drinks are offered, they are sold only to verified adults through our restricted drinks section. Our rider will check ID at delivery and will not hand over alcohol to anyone underage or without ID; the drinks will be refunded.",
    ],
  },
  privacy: {
    title: "Privacy policy",
    body: [
      `${site.legalName} ("Kilele") respects your privacy and processes personal data in line with the Kenya Data Protection Act, 2019.`,
      "## What we collect",
      "Your name, phone number, delivery location, neighbourhood, order history and messages you send us. For drinks accounts: date of birth, the last four digits of your ID number and a hashed PIN.",
      "## Why we use it",
      "To deliver orders, take payments, send Saturday Drop alerts you agreed to, verify age for restricted products, and decide where to open our lounge (using neighbourhood totals only).",
      "## Sharing",
      "We share data only with service providers that help us operate (payments via Safaricom M-Pesa, hosting, messaging). We never sell your data.",
      "## Your rights",
      `You can ask to see, correct or delete your data, or unsubscribe from alerts at any time, by writing to ${site.email} or messaging us on WhatsApp.`,
    ],
  },
  terms: {
    title: "Terms of use",
    body: [
      `These terms apply to orders placed with ${site.legalName} through ${site.domain} or WhatsApp.`,
      "Prices are in Kenya shillings and may change between drops. Meat prices are per kg and final weights are confirmed after cutting. Product photos and illustrations are for guidance.",
      "Orders are confirmed when we accept them on the site or on WhatsApp. We may cancel and refund an order if stock runs out or delivery is not possible.",
      "Restricted products are sold only to verified adults, subject to Kenyan law.",
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(policies).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = policies[params.slug];
  return p ? { title: p.title } : {};
}

export default function PolicyPage({ params }: { params: { slug: string } }) {
  const p = policies[params.slug];
  if (!p) notFound();
  return (
    <article className="container max-w-3xl py-12">
      <h1 className="text-4xl font-bold">{p.title}</h1>
      <p className="mt-2 text-sm text-muted">Draft — to be reviewed before launch.</p>
      <div className="prose-k mt-8">
        {p.body.map((x, i) => (x.startsWith("## ") ? <h2 key={i}>{x.slice(3)}</h2> : <p key={i}>{x}</p>))}
      </div>
    </article>
  );
}
