import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Art } from "@/components/Art";
import { ProductGallery } from "@/components/Media";
import { TraceCard } from "@/components/TraceCard";
import { BuyBox } from "@/components/BuyBox";
import { ProductCard } from "@/components/ProductCard";
import { byCategory, categoryName, getProduct, products } from "@/data/products";
import { orderRules, site } from "@/config/site";

export const revalidate = 3600;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProduct(params.slug);
  return p ? { title: `${p.name} — Kilele Farms Market`, description: `${p.short} ${p.leadTime}.` } : {};
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const p = getProduct(params.slug);
  if (!p) notFound();
  const related = byCategory(p.category).filter((x) => x.slug !== p.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    brand: { "@type": "Brand", name: "Kilele Farms" },
    image: p.images?.map((i) => `${site.url}${i}`),
    offers: { "@type": "Offer", priceCurrency: site.currency, price: p.price, availability: "https://schema.org/PreOrder" },
  };

  return (
    <div className="container py-10">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
        <Link href="/market" className="hover:underline">Market</Link> /{" "}
        <Link href={`/market/category/${p.category}`} className="hover:underline">{categoryName(p.category)}</Link> / <span>{p.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          {p.images?.length || p.video ? (
            <ProductGallery name={p.name} images={p.images} video={p.video} />
          ) : (
            <Art kind={p.art} label={`${p.name} (illustration; photo coming soon)`} className="aspect-square" />
          )}
          {p.category !== "extras" && <TraceCard />}
        </div>

        <div>
          <h1 className="text-3xl font-bold md:text-4xl">{p.name}</h1>
          <p className="mt-3 text-lg text-muted">{p.description}</p>
          {p.serves && <p className="mt-2 font-semibold text-gardens">Serves {p.serves}</p>}
          <p className="mt-2 text-sm text-muted">Lead time: {p.leadTime}</p>
          <div className="mt-6">
            <BuyBox slug={p.slug} />
          </div>
          {p.unit === "kg" && <p className="mt-4 rounded-xl bg-sand/70 p-4 text-sm text-ink/80">{orderRules.weightNote}</p>}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-bold">You may also like</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <ProductCard key={r.slug} p={r} />
            ))}
          </div>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
