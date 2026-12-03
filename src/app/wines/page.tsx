import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Kilele Wines & Spirits — coming soon",
  description: "Kilele Wines & Spirits is coming soon. Wines and spirits to pair with Kitui Galla nyama choma. For adults 18+ only.",
};

/**
 * KILELE WINES — placeholder page (to be developed later).
 * Brand teaser only: no products, prices or online sales here.
 * Any future online sales must go through the restricted, age-verified
 * drinks section (see src/lib/drinksAuth.ts) and the licences required by law.
 */
export default function WinesPage() {
  return (
    <>
      <section className="bg-[#2E1A3B]">
        <h1 className="sr-only">Kilele Wines &amp; Spirits</h1>
        {/* Landscape banner on tablets and desktops, portrait banner on phones */}
        <div className="relative mx-auto hidden aspect-[8/3] max-w-[1600px] md:block">
          <Image src="/images/wines/banner-landscape.webp" alt="Kilele Wines & Spirits banner" fill priority sizes="100vw" className="object-cover" />
        </div>
        <div className="relative mx-auto aspect-[526/870] w-full max-w-md md:hidden">
          <Image src="/images/wines/banner.webp" alt="Kilele Wines & Spirits banner" fill priority sizes="100vw" className="object-cover" />
        </div>
      </section>

      <section className="container max-w-3xl py-16 text-center">
        <p className="eyebrow">Coming soon</p>
        <h2 className="mt-2 text-3xl font-bold md:text-4xl">Kilele Wines &amp; Spirits</h2>
        <p className="mt-4 text-lg text-muted">
          A curated selection of wines and spirits to pair with your nyama choma is on the way. We&apos;re putting the details together — check back soon.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/market" className="btn-dark">Shop the Market</Link>
          <Link href="/chill-spot" className="btn-outline text-primary">Kilele Chill Spot</Link>
        </div>
        <p className="mt-10 text-xs text-muted">Not for sale to persons under the age of 18. Drink responsibly.</p>
      </section>
    </>
  );
}
