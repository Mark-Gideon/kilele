import type { Metadata } from "next";
import { QuoteForm } from "@/components/QuoteForm";
import { site } from "@/config/site";
import { waGeneral } from "@/lib/whatsapp";

export const metadata: Metadata = { title: "Contact Kilele Group", description: "WhatsApp, call or email Kilele Farms Market, Kilele Chill Spot, Kilele Wines or Kilele Digital Solutions." };

export default function ContactPage() {
  return (
    <div className="container grid gap-10 py-14 md:grid-cols-2">
      <div>
        <h1 className="text-4xl font-bold">Talk to us</h1>
        <p className="mt-3 text-lg text-muted">The fastest way to reach us is WhatsApp. We reply during business hours.</p>
        <a href={waGeneral("an order or enquiry")} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6">Chat on WhatsApp</a>
        <dl className="mt-8 space-y-4">
          <div><dt className="text-sm font-semibold text-muted">Phone</dt><dd><a href={site.phoneHref} className="text-lg font-semibold">{site.phone}</a></dd></div>
          <div><dt className="text-sm font-semibold text-muted">Email</dt><dd><a href={`mailto:${site.email}`} className="text-lg font-semibold">{site.email}</a></dd></div>
          <div><dt className="text-sm font-semibold text-muted">Orders</dt><dd><a href={`mailto:${site.emails.market}`}>{site.emails.market}</a></dd></div>
          <div><dt className="text-sm font-semibold text-muted">Digital Solutions</dt><dd><a href={`mailto:${site.emails.digital}`}>{site.emails.digital}</a></dd></div>
          <div><dt className="text-sm font-semibold text-muted">Hours</dt><dd>{site.hours}</dd></div>
        </dl>
      </div>
      <div className="self-start">
        <QuoteForm division="general" />
      </div>
    </div>
  );
}
