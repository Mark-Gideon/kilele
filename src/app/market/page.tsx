import type { Metadata } from "next";
import Link from "next/link";
import { DropStrip } from "@/components/DropStrip";
import { PriceList } from "@/components/PriceList";
import { Photo } from "@/components/Media";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";
import { byCategory, categories } from "@/data/products";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Kilele Farms Market — Goat meat delivery in Nairobi",
  description:
    "Order Kitui Galla goat meat online: choma ribs & leg, wet-fry cubes, mince, whole goats and choma boxes. Saturday delivery to Ruaka, Kiambu Road, Utawala and Nairobi. Pay with M-Pesa.",
};

export default function MarketPage() {
  return (
    <>
      <section className="bg-primary py-14 text-cream">
        <div className="container grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
          <p className="eyebrow mb-3">Kilele Farms Market</p>
          <h1 className="max-w-3xl text-4xl font-bold text-cream md:text-5xl">Fresh Kitui Galla mbuzi, cut to order.</h1>
          <p className="mt-4 max-w-2xl text-lg text-cream/80">
            Pre-order by Thursday, we slaughter only what&apos;s ordered, and deliver on Saturday. Every product is traceable to its batch.
          </p>
          <nav aria-label="Categories" className="mt-8 flex flex-wrap gap-2">
            {categories.map((c) => (
              <a key={c.id} href={`#${c.id}`} className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-cream hover:bg-white/20">
                {c.name}
              </a>
            ))}
            <a href="#price-list" className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-cream hover:bg-white/20">
              Price list
            </a>
            <Link href="/market/planner" className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-primary-dark">
              Choma Planner
            </Link>
          </nav>
          </div>
          <Photo src="/images/market/choma2.webp" alt="Nyama choma on the grill" className="hidden aspect-[4/3] lg:block" priority sizes="40vw" />
        </div>
      </section>
      <DropStrip />
      <div className="container space-y-16 py-14">
        {categories.map((c) => {
          const items = byCategory(c.id);
          if (!items.length) return null;
          return (
            <section key={c.id} id={c.id} className="scroll-mt-28">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <SectionHeading title={c.name} intro={c.blurb} />
                <Link href={`/market/category/${c.id}`} className="mb-8 text-sm font-semibold text-primary hover:underline">
                  View category →
                </Link>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((p) => (
                  <ProductCard key={p.slug} p={p} />
                ))}
              </div>
            </section>
          );
        })}
        <section id="price-list" className="scroll-mt-28">
          <SectionHeading eyebrow="Butchery" title="Price list" intro="Today's cuts at a glance. Prices are per kg unless stated; final weight is confirmed after cutting." />
          <PriceList />
        </section>
      </div>
    </>
  );
}
