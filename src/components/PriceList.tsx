import Link from "next/link";
import Image from "next/image";
import { priceList } from "@/data/priceList";
import { kes } from "@/lib/format";
import { waLink } from "@/lib/whatsapp";

/** Butchery price list with photos. Items with a product page link to it; the rest order on WhatsApp. */
export function PriceList() {
  const groups = Array.from(new Set(priceList.map((p) => p.group)));
  return (
    <div className="space-y-10">
      {groups.map((g) => (
        <div key={g}>
          <h3 className="mb-4 text-xl font-bold">{g}</h3>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {priceList
              .filter((p) => p.group === g)
              .map((p) => (
                <li key={p.id} className="card flex items-center gap-4 p-3">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-sand">
                    <Image src={p.image} alt={p.name} fill sizes="80px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-ink">{p.name}</p>
                    {p.swahili && <p className="text-xs italic text-muted">{p.swahili}</p>}
                    <p className="mt-0.5 text-sm">
                      <span className="text-muted">{p.unit === "from" ? "from " : ""}</span>
                      <span className="font-bold">{kes(p.price)}</span>
                      {p.unit === "per kg" && <span className="text-muted"> / kg</span>}
                    </p>
                  </div>
                  {p.productSlug ? (
                    <Link href={`/market/product/${p.productSlug}`} className="rounded-full bg-primary px-3 py-2 text-xs font-semibold text-cream">
                      Order
                    </Link>
                  ) : (
                    <a
                      href={waLink(`Hello Kilele Farms Market! I'd like to order ${p.name} (${kes(p.price)} ${p.unit}). How many kg are available this Saturday?`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-[#25D366] px-3 py-2 text-xs font-semibold text-white"
                    >
                      WhatsApp
                    </a>
                  )}
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
