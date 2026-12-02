"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useCart } from "@/lib/cart";
import { describeLine, lineTotal, totals, visibleOptions } from "@/lib/order";
import { kes } from "@/lib/format";
import { upsells } from "@/data/products";
import { unitPriceFor } from "@/lib/pricing";
import { features, orderRules } from "@/config/site";

export function CartDrawer() {
  const { lines, open, setOpen, update, remove, add, clubDiscount } = useCart();
  const closeRef = useRef<HTMLButtonElement>(null);
  const t = totals(lines, undefined, clubDiscount);
  const extras = upsells().filter((u) => !lines.some((l) => l.slug === u.slug));

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-labelledby="cart-title">
      <button type="button" className="absolute inset-0 bg-black/40" aria-label="Close cart" onClick={() => setOpen(false)} />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream shadow-2xl">
        <div className="flex items-center justify-between border-b border-black/10 px-5 py-4">
          <h2 id="cart-title" className="text-xl font-bold">Your order</h2>
          <button ref={closeRef} type="button" onClick={() => setOpen(false)} className="h-11 w-11 rounded-full hover:bg-black/5" aria-label="Close">
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {lines.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-muted">Your cart is empty.</p>
              <Link href="/market" onClick={() => setOpen(false)} className="btn-dark mt-4">
                Browse the Market
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {lines.map((l) => {
                const step = l.unit === "kg" ? 0.5 : 1;
                return (
                  <li key={l.id} className="card p-4">
                    <div className="flex justify-between gap-3">
                      <div>
                        <p className="font-semibold text-ink">{l.name}</p>
                        {l.options && <p className="text-sm text-muted">{visibleOptions(l.options).join(" · ")}</p>}
                        {l.depositPercent && <p className="mt-1 text-xs font-semibold text-gardens">{l.depositPercent}% deposit due now</p>}
                      </div>
                      <p className="whitespace-nowrap font-semibold">{kes(lineTotal(l))}</p>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2" aria-label={`Quantity for ${l.name}`}>
                        <button type="button" className="h-9 w-9 rounded-full ring-1 ring-black/15" onClick={() => update(l.id, +(l.quantity - step).toFixed(1))} aria-label="Decrease">
                          −
                        </button>
                        <span className="min-w-[3.5rem] text-center text-sm font-semibold">{l.unit === "kg" ? `${l.quantity} kg` : l.quantity}</span>
                        <button type="button" className="h-9 w-9 rounded-full ring-1 ring-black/15" onClick={() => update(l.id, +(l.quantity + step).toFixed(1))} aria-label="Increase">
                          +
                        </button>
                      </div>
                      <button type="button" className="text-sm text-muted underline" onClick={() => remove(l.id)}>
                        Remove
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}

          {lines.length > 0 && extras.length > 0 && (
            <section className="mt-6" aria-labelledby="upsell-title">
              <h3 id="upsell-title" className="mb-2 text-base font-semibold">Complete your choma</h3>
              <ul className="space-y-2">
                {extras.map((u) => (
                  <li key={u.slug} className="flex items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 ring-1 ring-black/5">
                    <span className="text-sm">
                      {u.name} <span className="text-muted">· {kes(u.price)}</span>
                    </span>
                    <button
                      type="button"
                      className="rounded-full bg-primary px-3 py-1.5 text-sm font-semibold text-cream"
                      onClick={() => add({ slug: u.slug, name: u.name, unit: u.unit, quantity: 1, unitPrice: unitPriceFor(u.slug) ?? u.price })}
                    >
                      Add
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {lines.length > 0 && (
          <div className="border-t border-black/10 bg-white px-5 py-4">
            <dl className="space-y-1 text-sm">
              <div className="flex justify-between">
                <dt>Subtotal (estimated)</dt>
                <dd>{kes(t.subtotal)}</dd>
              </div>
              {t.discount > 0 && (
                <div className="flex justify-between text-success">
                  <dt>Mbuzi Club {clubDiscount}% off</dt>
                  <dd>−{kes(t.discount)}</dd>
                </div>
              )}
            </dl>
            <p className="mt-2 text-xs text-muted">{orderRules.cutoffText}. Delivery fee calculated at checkout.</p>
            {features.shopLive ? (
              <Link href="/checkout" onClick={() => setOpen(false)} className="btn-primary mt-3 w-full">
                Checkout
              </Link>
            ) : (
              <Link href="/club" onClick={() => setOpen(false)} className="btn-primary mt-3 w-full">
                Join the club to order first
              </Link>
            )}
            <p className="sr-only">{lines.map(describeLine).join(", ")}</p>
          </div>
        )}
      </aside>
    </div>
  );
}
