import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";
import { byCategory, categories, type CategoryId } from "@/data/products";

export function generateStaticParams() {
  return categories.map((c) => ({ id: c.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const c = categories.find((x) => x.id === params.id);
  return c ? { title: `${c.name} — Kilele Farms Market`, description: c.blurb } : {};
}

export default function CategoryPage({ params }: { params: { id: string } }) {
  const c = categories.find((x) => x.id === params.id);
  if (!c) notFound();
  const items = byCategory(c.id as CategoryId);
  return (
    <div className="container py-12">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
        <Link href="/market" className="hover:underline">Market</Link> / <span>{c.name}</span>
      </nav>
      <SectionHeading as="h1" title={c.name} intro={c.blurb} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <ProductCard key={p.slug} p={p} />
        ))}
      </div>
    </div>
  );
}
