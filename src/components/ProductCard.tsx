import Link from "next/link";
import { Art } from "@/components/Art";
import { Photo } from "@/components/Media";
import { type Product, unitLabel } from "@/data/products";
import { kes } from "@/lib/format";

export function ProductCard({ p }: { p: Product }) {
  return (
    <article className="card group flex flex-col overflow-hidden">
      <Link href={`/market/product/${p.slug}`} className="flex flex-1 flex-col focus-visible:outline-none">
        {p.images?.[0] ? (
          <Photo src={p.images[0]} alt={p.name} rounded="rounded-none" />
        ) : (
          <Art kind={p.art} label={`${p.name} (illustration)`} rounded="rounded-none" />
        )}
        <div className="flex flex-1 flex-col gap-2 p-5">
          <div className="flex flex-wrap gap-1.5">
            {p.tags?.map((t) => (
              <span key={t} className="rounded-full bg-accent/20 px-2.5 py-0.5 text-xs font-semibold text-primary-dark">
                {t}
              </span>
            ))}
            {p.category !== "extras" && <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">Traceable</span>}
            {p.video && <span className="rounded-full bg-gardens/10 px-2.5 py-0.5 text-xs font-semibold text-gardens">▶ Video</span>}
          </div>
          <h3 className="text-lg font-bold group-hover:underline">{p.name}</h3>
          <p className="flex-1 text-sm text-muted">{p.short}</p>
          <div className="flex items-end justify-between gap-2 pt-1">
            <p>
              <span className="text-xs text-muted">{unitLabel(p)} </span>
              <span className="text-lg font-bold text-ink">{kes(p.price)}</span>
            </p>
            <p className="text-right text-xs text-muted">{p.leadTime}</p>
          </div>
          {p.serves && <p className="text-xs font-semibold text-gardens">Serves {p.serves}</p>}
        </div>
      </Link>
    </article>
  );
}
