"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart";
import { describeLine, lineTotal, totals } from "@/lib/order";
import { kes, normalisePhone } from "@/lib/format";
import { features, orderRules, timeSlots, zones } from "@/config/site";

type Stage = "form" | "sending" | "awaiting-mpesa" | "error";

export function CheckoutForm() {
  const router = useRouter();
  const { lines, clear, clubDiscount } = useCart();
  const [zoneId, setZoneId] = useState(zones[0].id);
  const [slot, setSlot] = useState(timeSlots[0]);
  const [payMethod, setPayMethod] = useState<"mpesa" | "whatsapp">(features.mpesaEnabled ? "mpesa" : "whatsapp");
  const [stage, setStage] = useState<Stage>("form");
  const [message, setMessage] = useState("");
  const [orderNo, setOrderNo] = useState("");
  const [waUrl, setWaUrl] = useState("");

  const t = totals(lines, zoneId, clubDiscount);

  // Poll payment status while waiting for the customer to enter their M-Pesa PIN.
  useEffect(() => {
    if (stage !== "awaiting-mpesa" || !orderNo) return;
    let tries = 0;
    const timer = setInterval(async () => {
      tries++;
      try {
        const res = await fetch(`/api/orders/${orderNo}`, { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (data.status === "paid" || data.status === "deposit_paid") {
            clearInterval(timer);
            clear();
            router.push(`/order/${orderNo}?paid=1`);
            return;
          }
          if (data.status === "payment_failed") {
            clearInterval(timer);
            setMessage(data.paymentMessage || "The M-Pesa payment didn't go through. You can try again or confirm on WhatsApp.");
            setStage("error");
            return;
          }
        }
      } catch {
        /* keep polling */
      }
      if (tries > 30) {
        clearInterval(timer);
        setMessage("We haven't received confirmation yet. If you paid, your order is safe — we'll confirm on WhatsApp.");
        setStage("error");
      }
    }, 4000);
    return () => clearInterval(timer);
  }, [stage, orderNo, clear, router]);

  if (lines.length === 0 && stage === "form") {
    return (
      <div className="card p-10 text-center">
        <p className="text-muted">Your cart is empty.</p>
        <Link href="/market" className="btn-dark mt-4">Browse the Market</Link>
      </div>
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const phone = normalisePhone(String(form.get("phone") ?? ""));
    const name = String(form.get("name") ?? "").trim();
    const location = String(form.get("location") ?? "").trim();
    if (!name || !phone || !location) {
      setMessage(!phone ? "Please enter a valid M-Pesa phone number, e.g. 0712 345 678." : "Please fill in your name and delivery location.");
      setStage("error");
      return;
    }
    setStage("sending");
    setMessage("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lines,
          zoneId,
          slot,
          name,
          phone,
          location,
          notes: String(form.get("notes") ?? ""),
          payMethod,
          clubMember: clubDiscount > 0,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Could not place the order.");

      setOrderNo(data.orderNo);
      setWaUrl(data.whatsappUrl);
      try {
        const saved = JSON.parse(localStorage.getItem("kilele-orders") ?? "[]");
        localStorage.setItem("kilele-orders", JSON.stringify([{ orderNo: data.orderNo, summary: data.summary, createdAt: new Date().toISOString() }, ...saved].slice(0, 10)));
      } catch {
        /* ignore */
      }

      if (payMethod === "whatsapp") {
        clear();
        window.open(data.whatsappUrl, "_blank", "noopener,noreferrer");
        router.push(`/order/${data.orderNo}`);
        return;
      }
      if (data.stk?.ok) {
        setMessage(data.stk.message);
        setStage("awaiting-mpesa");
      } else {
        setMessage(data.stk?.message ?? "M-Pesa is unavailable right now. Please confirm your order on WhatsApp.");
        setStage("error");
      }
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Could not place the order.");
      setStage("error");
    }
  }

  if (stage === "awaiting-mpesa") {
    return (
      <div className="card mx-auto max-w-lg p-8 text-center" role="status">
        <p className="text-5xl" aria-hidden="true">📱</p>
        <h2 className="mt-3 text-2xl font-bold">Check your phone</h2>
        <p className="mt-2 text-muted">{message || "Enter your M-Pesa PIN to pay"} — {kes(t.dueNow)} for order {orderNo}.</p>
        <p className="mt-4 text-sm text-muted">Waiting for confirmation…</p>
        <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-outline mt-6 text-primary">Having trouble? Confirm on WhatsApp</a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-8 lg:grid-cols-[1.4fr_1fr]" noValidate>
      <div className="space-y-8">
        <fieldset className="card p-6">
          <legend className="px-1 text-lg font-bold text-primary">1. Delivery</legend>
          <div className="mt-2 grid gap-3">
            {zones.map((z) => (
              <label key={z.id} className={`flex cursor-pointer items-start gap-3 rounded-xl p-4 ring-2 ${zoneId === z.id ? "bg-primary/5 ring-primary" : "ring-black/10"}`}>
                <input type="radio" name="zone" checked={zoneId === z.id} onChange={() => setZoneId(z.id)} className="mt-1 h-4 w-4" />
                <span className="flex-1">
                  <span className="block font-semibold">{z.name}</span>
                  <span className="block text-sm text-muted">{z.areas.join(", ")}</span>
                </span>
                <span className="text-sm font-semibold">{z.fee === 0 ? "Free" : kes(z.fee)}</span>
              </label>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted">Outside these areas? Choose WhatsApp below and we&apos;ll quote delivery.</p>
          <div className="mt-5">
            <label htmlFor="slot" className="label">Time slot</label>
            <select id="slot" className="input" value={slot} onChange={(e) => setSlot(e.target.value)}>
              {timeSlots.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <p className="mt-1 text-xs text-muted">{orderRules.cutoffText}. Whole goats are delivered on your chosen event date.</p>
          </div>
          <div className="mt-5">
            <label htmlFor="location" className="label">Delivery location</label>
            <input id="location" name="location" className="input" placeholder="Estate, street, house/gate number, landmark" required autoComplete="street-address" />
          </div>
        </fieldset>

        <fieldset className="card p-6">
          <legend className="px-1 text-lg font-bold text-primary">2. Your details</legend>
          <div className="mt-2 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="label">Name</label>
              <input id="name" name="name" className="input" autoComplete="name" required />
            </div>
            <div>
              <label htmlFor="phone" className="label">M-Pesa / WhatsApp number</label>
              <input id="phone" name="phone" className="input" inputMode="tel" autoComplete="tel" placeholder="0712 345 678" required />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="notes" className="label">Notes (optional)</label>
              <textarea id="notes" name="notes" rows={3} className="input" placeholder="Fat preference, gate instructions, drink choices…" />
            </div>
          </div>
        </fieldset>

        <fieldset className="card p-6">
          <legend className="px-1 text-lg font-bold text-primary">3. Payment</legend>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            {features.mpesaEnabled && (
              <label className={`cursor-pointer rounded-xl p-4 ring-2 ${payMethod === "mpesa" ? "bg-primary/5 ring-primary" : "ring-black/10"}`}>
                <input type="radio" name="pay" className="sr-only" checked={payMethod === "mpesa"} onChange={() => setPayMethod("mpesa")} />
                <span className="block font-semibold">Pay with M-Pesa</span>
                <span className="block text-sm text-muted">We send a PIN prompt to your phone.</span>
              </label>
            )}
            <label className={`cursor-pointer rounded-xl p-4 ring-2 ${payMethod === "whatsapp" ? "bg-primary/5 ring-primary" : "ring-black/10"}`}>
              <input type="radio" name="pay" className="sr-only" checked={payMethod === "whatsapp"} onChange={() => setPayMethod("whatsapp")} />
              <span className="block font-semibold">Confirm on WhatsApp</span>
              <span className="block text-sm text-muted">Chat with us first, pay after confirming.</span>
            </label>
          </div>
        </fieldset>
      </div>

      <aside className="card h-fit p-6 lg:sticky lg:top-28">
        <h2 className="text-xl font-bold">Order summary</h2>
        <ul className="mt-4 space-y-2 text-sm">
          {lines.map((l) => (
            <li key={l.id} className="flex justify-between gap-3">
              <span>{describeLine(l)}</span>
              <span className="whitespace-nowrap font-semibold">{kes(lineTotal(l))}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-4 space-y-1.5 border-t border-black/10 pt-4 text-sm">
          <div className="flex justify-between"><dt>Subtotal</dt><dd>{kes(t.subtotal)}</dd></div>
          {t.discount > 0 && (
            <div className="flex justify-between text-success"><dt>Mbuzi Club discount</dt><dd>−{kes(t.discount)}</dd></div>
          )}
          <div className="flex justify-between"><dt>Delivery</dt><dd>{t.delivery === 0 ? "Free" : kes(t.delivery)}</dd></div>
          <div className="flex justify-between border-t border-black/10 pt-2 text-base font-bold"><dt>Estimated total</dt><dd>{kes(t.total)}</dd></div>
          {t.dueNow !== t.total && (
            <div className="flex justify-between font-semibold text-gardens"><dt>Due now (incl. deposits)</dt><dd>{kes(t.dueNow)}</dd></div>
          )}
        </dl>
        <p className="mt-3 text-xs text-muted">{orderRules.weightNote}</p>
        {stage === "error" && message && (
          <p className="mt-3 text-sm font-semibold text-danger" role="alert">
            {message}
            {waUrl && (
              <>
                {" "}
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="underline">Confirm on WhatsApp</a>
              </>
            )}
          </p>
        )}
        <button type="submit" className="btn-primary mt-5 w-full" disabled={stage === "sending"}>
          {stage === "sending" ? "Placing order…" : payMethod === "mpesa" ? `Pay ${kes(t.dueNow)} with M-Pesa` : "Send order on WhatsApp"}
        </button>
        <p className="mt-3 text-center text-xs text-muted">
          By ordering you agree to our <Link href="/policies/delivery" className="underline">delivery & refund policy</Link>.
        </p>
      </aside>
    </form>
  );
}
