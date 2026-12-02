import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { DropStrip } from "@/components/DropStrip";
import { products } from "@/data/products";
import { kes } from "@/lib/format";
import { zones } from "@/config/site";

export const revalidate = 3600;

/** Local SEO landing pages for our core neighbourhoods. */
const areas: Record<string, { name: string; nearby: string }> = {
  ruaka: { name: "Ruaka", nearby: "Ruaka town, Ndenderu, Gachie, Banana and Two Rivers" },
  "kiambu-road": { name: "Kiambu Road", nearby: "Ridgeways, Thindigua, Kirigiti, Muthaiga North and the Northern Bypass" },
  utawala: { name: "Utawala", nearby: "Eastern Bypass, Ruai, Mihango, Embakasi and Fedha" },
};

export function generateStaticParams() {
  return Object.keys(areas).map((area) => ({ area }));
}

export function generateMetadata({ params }: { params: { area: string } }): Metadata {
  const a = areas[params.area];
  return a
    ? {
        title: `Goat meat & nyama choma delivery in ${a.name}`,
        description: `Fresh Kitui Galla goat meat — choma ribs & leg, wet-fry cubes, whole goats and choma boxes — delivered to ${a.name} every Saturday. Pay with M-Pesa or order on WhatsApp.`,
      }
    : {};
}

export default function AreaPage({ params }: { params: { area: string } }) {
  const a = areas[params.area];
  if (!a) notFound();
  const zone = zones.find((z) => z.areas.some((x) => x.toLowerCase().includes(a.name.toLowerCase().split(" ")[0])));
  const featured = products.filter((p) => ["choma-ribs-and-leg", "whole-galla-mbuzi", "weekend-box-for-6"].includes(p.slug));
  return (
    <>
      <section className="bg-primary py-14 text-cream">
        <div className="container">
          <p className="eyebrow mb-3">Delivering to {a.name}</p>
          <h1 className="max-w-3xl text-4xl font-bold text-cream md:text-5xl">Fresh Kitui Galla goat meat, delivered in {a.name}.</h1>
          <p className="mt-4 max-w-2xl text-lg text-cream/80">
            We deliver every Saturday across {a.nearby}.
            {zone && ` Delivery is ${zone.fee === 0 ? "free" : kes(zone.fee)}${zone.freeAbove ? `, free on orders above ${kes(zone.freeAbove)}` : ""}.`}
          </p>
          <Link href="/market" className="btn-primary mt-8">Order for Saturday</Link>
        </div>
      </section>
      <DropStrip />
      <section className="container py-14">
        <h2 className="mb-6 text-2xl font-bold">Popular in {a.name}</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((p) => (
            <ProductCard key={p.slug} p={p} />
          ))}
        </div>
      </section>
    </>
  );
}
