"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useCart } from "@/lib/cart";
import { unitPriceFor } from "@/lib/pricing";
import { getProduct } from "@/data/products";
import { kes } from "@/lib/format";
import { features } from "@/config/site";

const appetites = [
  { id: "light", label: "Light (lots of other food)", g: 250 },
  { id: "normal", label: "Normal (choma is the main dish)", g: 350 },
  { id: "hearty", label: "Hearty (big eaters, long afternoon)", g: 450 },
] as const;

const roundHalf = (n: number) => Math.ceil(n * 2) / 2;

export function ChomaPlanner() {
  const { add } = useCart();
  const [adults, setAdults] = useState(10);
  const [kids, setKids] = useState(0);
  const [appetite, setAppetite] = useState<(typeof appetites)[number]["id"]>("normal");
  const [marinated, setMarinated] = useState(true);
  const [drinks, setDrinks] = useState(true);
  const [added, setAdded] = useState(false);

  const plan = useMemo(() => {
    const g = appetites.find((a) => a.id === appetite)!.g;
    const totalKg = roundHalf((adults * g + kids * g * 0.5) / 1000);
    const guests = adults + kids;
    const cubesKg = totalKg >= 4 ? roundHalf(totalKg * 0.2) : 0;
    const ribsKg = Math.max(roundHalf(totalKg - cubesKg), 1);
    const prepId = marinated ? "marinated" : "raw";
    type PlanLine = { slug: string; quantity: number; options: Record<string, string> };
    const base: PlanLine[] = [
      { slug: "choma-ribs-and-leg", quantity: ribsKg, options: { cut: "Ribs & leg mix", prepId, prep: marinated ? "Marinated (house choma rub)" : "Raw" } },
      ...(cubesKg ? [{ slug: "tumbukiza-wet-fry-cubes", quantity: cubesKg, options: { cut: "Bone-in cubes", prepId: "raw", prep: "Raw" } }] : []),
      { slug: "kachumbari-pack", quantity: Math.max(1, Math.ceil(guests / 5)), options: {} },
      { slug: "choma-spice", quantity: Math.max(1, Math.ceil(totalKg / 6)), options: {} },
      { slug: "charcoal-5kg", quantity: Math.max(1, Math.ceil(totalKg / 2.5)), options: {} },
      ...(drinks ? [{ slug: "soft-drinks-6", quantity: Math.max(1, Math.ceil(guests / 6)), options: {} }] : []),
    ];
    const lines = base.map((l) => {
      const p = getProduct(l.slug)!;
      const unitPrice = unitPriceFor(l.slug, l.options) ?? p.price;
      return { ...l, name: p.name, unit: p.unit, unitPrice, total: unitPrice * l.quantity };
    });
    const total = lines.reduce((s, l) => s + l.total, 0);
    return { totalKg, lines, total, suggestWholeGoat: totalKg >= 12 };
  }, [adults, kids, appetite, marinated, drinks]);

  function addAll() {
    plan.lines.forEach((l) => add({ slug: l.slug, name: l.name, unit: l.unit, unitPrice: l.unitPrice, quantity: l.quantity, options: l.options }));
    setAdded(true);
  }

  const Num = ({ id, label, value, set, min = 0 }: { id: string; label: string; value: number; set: (n: number) => void; min?: number }) => (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      <div className="flex items-center gap-3">
        <button type="button" className="h-11 w-11 rounded-full bg-white ring-1 ring-black/15" onClick={() => set(Math.max(min, value - 1))} aria-label={`Fewer ${label.toLowerCase()}`}>−</button>
        <input id={id} type="number" min={min} max={500} value={value} onChange={(e) => set(Math.max(min, Math.min(500, Number(e.target.value) || 0)))} className="input w-24 text-center" />
        <button type="button" className="h-11 w-11 rounded-full bg-white ring-1 ring-black/15" onClick={() => set(Math.min(500, value + 1))} aria-label={`More ${label.toLowerCase()}`}>+</button>
      </div>
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
      <div className="card space-y-6 p-6">
        <div className="grid gap-5 sm:grid-cols-2">
          {Num({ id: "adults", label: "Adults", value: adults, set: setAdults, min: 1 })}
          {Num({ id: "kids", label: "Children", value: kids, set: setKids })}
        </div>
        <fieldset>
          <legend className="label">Appetite</legend>
          <div className="space-y-2">
            {appetites.map((a) => (
              <label key={a.id} className="flex cursor-pointer items-center gap-3 rounded-xl bg-white px-4 py-3 ring-1 ring-black/10">
                <input type="radio" name="appetite" checked={appetite === a.id} onChange={() => setAppetite(a.id)} className="h-4 w-4" />
                <span className="text-sm">{a.label}</span>
                <span className="ml-auto text-xs text-muted">{a.g} g / adult</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="flex items-center gap-3 text-sm">
          <input type="checkbox" checked={marinated} onChange={(e) => setMarinated(e.target.checked)} className="h-4 w-4" /> Marinate the choma (house rub)
        </label>
        <label className="flex items-center gap-3 text-sm">
          <input type="checkbox" checked={drinks} onChange={(e) => setDrinks(e.target.checked)} className="h-4 w-4" /> Add soft drinks
        </label>
      </div>

      <div className="card p-6" aria-live="polite">
        <p className="eyebrow">Your choma plan</p>
        <p className="mt-2 text-3xl font-bold text-primary">{plan.totalKg} kg of goat</p>
        <p className="text-sm text-muted">for {adults + kids} guests, bone-in weight before cooking</p>
        <ul className="mt-5 divide-y divide-black/5">
          {plan.lines.map((l) => (
            <li key={l.slug} className="flex justify-between gap-3 py-2.5 text-sm">
              <span>
                {l.unit === "kg" ? `${l.quantity} kg` : `${l.quantity} ×`} {l.name}
              </span>
              <span className="font-semibold">{kes(l.total)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex justify-between border-t border-black/10 pt-3 text-lg font-bold">
          <span>Estimated total</span>
          <span>{kes(plan.total)}</span>
        </div>
        {plan.suggestWholeGoat && (
          <p className="mt-4 rounded-xl bg-accent/15 p-3 text-sm">
            For {plan.totalKg} kg, a <Link href="/market/product/whole-galla-mbuzi" className="font-semibold underline">whole goat</Link> may be better value — and it&apos;s a showstopper at events.
          </p>
        )}
        {features.shopLive ? (
          <button type="button" onClick={addAll} className="btn-primary mt-5 w-full">
            {added ? "Added — add again?" : "Add this plan to my order"}
          </button>
        ) : (
          <Link href="/club" className="btn-primary mt-5 w-full">Join the club to order first</Link>
        )}
        <p className="mt-3 text-xs text-muted">Final meat weight is confirmed after cutting. You can adjust quantities in the cart.</p>
      </div>
    </div>
  );
}
