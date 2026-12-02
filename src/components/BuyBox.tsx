"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { getProduct } from "@/data/products";
import { unitPriceFor } from "@/lib/pricing";
import { useCart } from "@/lib/cart";
import { kes } from "@/lib/format";
import { waLink } from "@/lib/whatsapp";
import { visibleOptions } from "@/lib/order";
import { features, orderRules, site } from "@/config/site";

function Chips<T extends string | number>({
  label,
  options,
  value,
  onChange,
  render = (o) => String(o),
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  render?: (o: T) => string;
}) {
  return (
    <fieldset className="mb-5">
      <legend className="label">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={String(o)}
            type="button"
            aria-pressed={o === value}
            onClick={() => onChange(o)}
            className={`chip ${o === value ? "chip-active" : ""}`}
          >
            {render(o)}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function BuyBox({ slug }: { slug: string }) {
  const p = getProduct(slug)!;
  const { add } = useCart();

  const [weight, setWeight] = useState<number>(p.weights?.[0] ?? 1);
  const [cut, setCut] = useState<string>(p.cuts?.[0] ?? "");
  const [prepId, setPrepId] = useState<string>(p.preparations?.[0]?.id ?? "");
  const [qty, setQty] = useState(1);
  const [tierId, setTierId] = useState(p.tiers?.[0]?.id ?? "");
  const [processingId, setProcessingId] = useState(p.processing?.[1]?.id ?? p.processing?.[0]?.id ?? "");
  const [eventDate, setEventDate] = useState("");
  const [payPlan, setPayPlan] = useState<"deposit" | "full">("deposit");
  const [error, setError] = useState("");

  const options = useMemo(() => {
    const o: Record<string, string> = {};
    if (p.cuts) o.cut = cut;
    if (p.preparations) {
      o.prepId = prepId;
      o.prep = p.preparations.find((x) => x.id === prepId)?.name ?? "";
    }
    if (p.tiers) {
      o.tierId = tierId;
      o.tier = p.tiers.find((t) => t.id === tierId)?.name ?? "";
      o.processingId = processingId;
      o.processing = p.processing?.find((x) => x.id === processingId)?.name ?? "";
      o.eventDate = eventDate ? `Event ${eventDate}` : "";
    }
    return o;
  }, [p, cut, prepId, tierId, processingId, eventDate]);

  const unitPrice = unitPriceFor(p.slug, options) ?? p.price;
  const quantity = p.unit === "kg" ? weight : qty;
  const total = unitPrice * quantity;

  // Enquiry-only items (breeding stock)
  if (p.enquiryOnly) {
    return (
      <div className="card p-6">
        <p className="text-sm text-muted">Indicative price</p>
        <p className="text-2xl font-bold">from {kes(p.price)}</p>
        <a
          href={waLink(`Hello Kilele Farms! I'm interested in ${p.name}. What's available now (age, weight, price)? I'd also like to arrange a farm visit.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mt-5 w-full"
        >
          Enquire on WhatsApp
        </a>
      </div>
    );
  }

  const minDate = (() => {
    const d = new Date();
    d.setDate(d.getDate() + orderRules.wholeGoatNoticeDays);
    return d.toISOString().slice(0, 10);
  })();

  function addToCart() {
    if (p.tiers && !eventDate) {
      setError("Please choose your event or delivery date.");
      return;
    }
    setError("");
    add({
      slug: p.slug,
      name: p.name,
      unit: p.unit,
      unitPrice,
      quantity,
      options,
      depositPercent: p.tiers && payPlan === "deposit" ? orderRules.wholeGoatDepositPercent : undefined,
    });
  }

  const shareText = `Want to share a whole Kitui Galla goat with me from Kilele Farms Market? ${p.tiers?.find((t) => t.id === tierId)?.dressedKg ?? ""} — we split the cost. Details: ${site.url}/market/product/${p.slug}`;

  return (
    <div className="card p-6">
      {p.weights && <Chips label="Weight" options={p.weights} value={weight} onChange={setWeight} render={(w) => `${w} kg`} />}
      {p.cuts && <Chips label="Cut" options={p.cuts} value={cut} onChange={setCut} />}
      {p.preparations && p.preparations.length > 1 && (
        <Chips
          label="Preparation"
          options={p.preparations.map((x) => x.id)}
          value={prepId}
          onChange={setPrepId}
          render={(id) => {
            const x = p.preparations!.find((y) => y.id === id)!;
            return x.extraPerKg ? `${x.name} (+${kes(x.extraPerKg)}/kg)` : x.name;
          }}
        />
      )}

      {p.tiers && (
        <>
          <fieldset className="mb-5">
            <legend className="label">Size</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {p.tiers.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={t.id === tierId}
                  onClick={() => setTierId(t.id)}
                  className={`rounded-xl p-4 text-left ring-2 transition ${t.id === tierId ? "bg-primary/5 ring-primary" : "bg-white ring-black/10 hover:ring-primary/40"}`}
                >
                  <span className="block font-semibold">{t.name}</span>
                  <span className="block text-sm text-muted">{t.dressedKg}</span>
                  <span className="mt-1 block text-sm text-muted">{t.idealFor}</span>
                  <span className="mt-2 block font-bold">{kes(t.price)}</span>
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className="mb-5">
            <legend className="label">Processing</legend>
            <div className="space-y-2">
              {p.processing?.map((x) => (
                <label key={x.id} className="flex cursor-pointer items-center gap-3 rounded-xl bg-white px-4 py-3 ring-1 ring-black/10">
                  <input type="radio" name="processing" checked={processingId === x.id} onChange={() => setProcessingId(x.id)} className="h-4 w-4" />
                  <span className="flex-1 text-sm">
                    {x.name}
                    {x.note && <span className="block text-xs text-muted">{x.note}</span>}
                  </span>
                  <span className="text-sm text-muted">{x.extra ? `+${kes(x.extra)}` : "included"}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="mb-5">
            <label htmlFor="event-date" className="label">Event / delivery date</label>
            <input id="event-date" type="date" min={minDate} value={eventDate} onChange={(e) => setEventDate(e.target.value)} className="input max-w-xs" />
            <p className="mt-1 text-xs text-muted">At least {orderRules.wholeGoatNoticeDays} days&apos; notice.</p>
          </div>
          <fieldset className="mb-5">
            <legend className="label">Payment</legend>
            <div className="flex flex-wrap gap-2">
              <button type="button" aria-pressed={payPlan === "deposit"} onClick={() => setPayPlan("deposit")} className={`chip ${payPlan === "deposit" ? "chip-active" : ""}`}>
                {orderRules.wholeGoatDepositPercent}% deposit now ({kes(total * orderRules.wholeGoatDepositPercent / 100)})
              </button>
              <button type="button" aria-pressed={payPlan === "full"} onClick={() => setPayPlan("full")} className={`chip ${payPlan === "full" ? "chip-active" : ""}`}>
                Pay in full
              </button>
            </div>
            <p className="mt-1 text-xs text-muted">Deposit refundable up to {orderRules.depositRefundableHours} hours before slaughter. Balance on delivery.</p>
          </fieldset>
        </>
      )}

      {!p.weights && !p.tiers && (
        <div className="mb-5">
          <span className="label">Quantity</span>
          <div className="flex items-center gap-3">
            <button type="button" className="h-11 w-11 rounded-full ring-1 ring-black/15" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
            <span className="min-w-[2rem] text-center text-lg font-semibold" aria-live="polite">{qty}</span>
            <button type="button" className="h-11 w-11 rounded-full ring-1 ring-black/15" onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity">+</button>
          </div>
        </div>
      )}

      <div className="flex items-end justify-between border-t border-black/10 pt-4">
        <div>
          <p className="text-sm text-muted">{p.unit === "kg" ? `${kes(unitPrice)} per kg × ${weight} kg` : "Total"}</p>
          <p className="text-2xl font-bold" aria-live="polite">{kes(total)}</p>
        </div>
      </div>

      {error && <p className="mt-3 text-sm font-semibold text-danger" role="alert">{error}</p>}

      {features.shopLive ? (
        <button type="button" onClick={addToCart} className="btn-primary mt-4 w-full">
          Add to Saturday order
        </button>
      ) : (
        <Link href="/club" className="btn-primary mt-4 w-full">
          Join the club to order first
        </Link>
      )}

      <a
        href={waLink(`Hello Kilele Farms Market! I'd like to order: ${quantity}${p.unit === "kg" ? " kg" : " ×"} ${p.name} (${visibleOptions(options).join(", ")}).`)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-outline mt-2 w-full text-primary"
      >
        Or order on WhatsApp
      </a>

      {p.tiers && (
        <a href={waLink(shareText, "")} target="_blank" rel="noopener noreferrer" className="mt-3 block text-center text-sm font-semibold text-gardens underline">
          Share a Goat — invite neighbours to split it
        </a>
      )}
    </div>
  );
}
