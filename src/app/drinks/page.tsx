import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { features } from "@/config/site";
import { drinkCategories, drinks } from "@/data/drinks";
import { verifiedDrinksPhone, LEGAL_AGE } from "@/lib/drinksAuth";
import { DrinkAddButton, DrinksSignOut } from "@/components/DrinksClient";
import { kes } from "@/lib/format";
import { Art } from "@/components/Art";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Drinks (18+, members only)", robots: { index: false, follow: false } };

export default function DrinksPage() {
  if (!features.drinksEnabled) {
    return (
      <div className="container max-w-2xl py-20 text-center">
        <h1 className="text-3xl font-bold">Drinks</h1>
        <p className="mt-3 text-muted">
          Our drinks selection isn&apos;t available online yet. Choma combos come with soft drinks — and when Kilele Chill Spot opens, you&apos;ll find the full bar there.
        </p>
      </div>
    );
  }

  const phone = verifiedDrinksPhone();
  if (!phone) redirect("/drinks/access");

  return (
    <div className="container py-12">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Restricted section · {LEGAL_AGE}+ verified members</p>
          <h1 className="mt-1 text-4xl font-bold">Drinks</h1>
          <p className="mt-2 max-w-2xl text-muted">
            Spirits, wine, beer and more to go with your choma. Your ID will be checked again by our rider at delivery. Not for sale to persons under {LEGAL_AGE}. Drink responsibly.
          </p>
        </div>
        <DrinksSignOut />
      </div>

      <div className="mt-10 space-y-12">
        {drinkCategories.map((c) => {
          const items = drinks.filter((d) => d.category === c.id);
          if (!items.length) return null;
          return (
            <section key={c.id} aria-labelledby={`dc-${c.id}`}>
              <h2 id={`dc-${c.id}`} className="mb-4 text-2xl font-bold">{c.name}</h2>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {items.map((d) => (
                  <li key={d.slug} className="card flex flex-col overflow-hidden">
                    <Art kind="drink" label="" className="aspect-[16/10]" rounded="rounded-none" />
                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="font-semibold text-ink">{d.name}</h3>
                      <p className="text-sm text-muted">
                        {d.sizeMl} ml{d.abv ? ` · ${d.abv}% ABV` : " · alcohol-free"}
                      </p>
                      <p className="mt-2 flex-1 text-lg font-bold">{kes(d.price)}</p>
                      <DrinkAddButton slug={d.slug} name={`${d.name} ${d.sizeMl}ml`} price={d.price} />
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
      <p className="mt-12 text-xs text-muted">Placeholder catalogue — replace with Kilele&apos;s licensed stock list. Prices include VAT.</p>
    </div>
  );
}
