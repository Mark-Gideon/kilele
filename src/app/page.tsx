import Link from "next/link";
import { Art } from "@/components/Art";
import { LoopVideo, Photo } from "@/components/Media";
import { DropStrip } from "@/components/DropStrip";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";
import { ClubSignup } from "@/components/ClubSignup";
import { TraceCard } from "@/components/TraceCard";
import { categories, products, videos } from "@/data/products";
import { publishedPosts } from "@/data/posts";
import { clubOffer, orderRules, zones } from "@/config/site";
import { kes } from "@/lib/format";

export const revalidate = 3600; // refresh drop data hourly

const journey = [
  { title: "Raised in Kitui", text: "Galla and Galla × Boer goats browsing natural bush on our farm.", image: "/images/farm/galla-goats.webp", alt: "Galla goats on the farm" },
  { title: "Vet-checked", text: "Every batch is checked by a registered vet before slaughter.", image: "/images/farm/goat-breed.webp", alt: "A healthy young Galla goat" },
  { title: "Slaughtered & cut", text: "At a licensed slaughterhouse, then cut to your order.", image: "/images/market/goat-limb.webp", alt: "Fresh goat ribs" },
  { title: "Delivered Saturday", text: "In insulated boxes to your door, in your chosen slot.", image: "/images/market/choma4.webp", alt: "Sliced nyama choma ready to serve" },
];

export default function HomePage() {
  const featured = ["choma-ribs-and-leg", "whole-galla-mbuzi", "weekend-box-for-6"]
    .map((s) => products.find((p) => p.slug === s)!)
    .filter(Boolean);
  const posts = publishedPosts().slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-primary text-cream">
        <div className="container grid items-center gap-10 py-16 md:grid-cols-[1.15fr_1fr] md:py-24">
          <div>
            <p className="eyebrow mb-4">Kilele Farms Market · Farm to plate</p>
            <h1 className="text-4xl font-bold leading-[1.08] text-cream md:text-6xl">
              Authentic Kitui Galla Mbuzi — raised on natural browse, delivered fresh.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-cream/80">
              Choma cuts, whole goats and ready-made choma boxes from our own farm in Kitui, delivered every Saturday across Ruaka, Kiambu Road, Utawala and Greater Nairobi.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/market/category/fresh-cuts" className="btn-primary">Order fresh cuts & choma</Link>
              <Link href="/market/product/whole-galla-mbuzi" className="btn-outline text-cream">Book a whole goat</Link>
            </div>
            <p className="mt-4 text-sm text-cream/60">{orderRules.cutoffText}.</p>
          </div>
          <div className="relative mx-auto w-full max-w-sm md:max-w-md">
            <LoopVideo video={videos.chomaBox} className="aspect-[4/5]" />
            <div className="absolute -bottom-6 -left-4 hidden w-64 md:block">
              <div className="card p-4 text-ink shadow-xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">Every order is traceable</p>
                <p className="mt-1 text-sm">Farm · breed · vet check · slaughter date</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <DropStrip />

      {/* CATEGORY BAR */}
      <section className="container py-14" aria-labelledby="cats">
        <h2 id="cats" className="sr-only">Shop by category</h2>
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.slice(0, 4).map((c) => (
            <li key={c.id}>
              <Link href={`/market/category/${c.id}`} className="card group block overflow-hidden">
                <Photo src={c.image} alt="" className="aspect-[16/10]" rounded="rounded-none" sizes="(min-width: 768px) 25vw, 50vw" />
                <span className="block px-4 py-3 font-heading font-semibold text-primary group-hover:underline">{c.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* FEATURED */}
      <section className="container pb-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="This Saturday" title="Customer favourites" />
          <Link href="/market" className="mb-8 font-semibold text-primary underline-offset-4 hover:underline">See the full Market →</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((p) => (
            <ProductCard key={p.slug} p={p} />
          ))}
        </div>
      </section>

      {/* JOURNEY + TRACE */}
      <section className="bg-sand/60 py-16">
        <div className="container">
          <SectionHeading eyebrow="From Kitui to your grill" title="We raise it, check it, cut it and deliver it." intro="No middlemen and no mystery meat. Here is the journey of every Kilele goat." />
          <ol className="grid gap-6 md:grid-cols-4">
            {journey.map((s, i) => (
              <li key={s.title} className="card overflow-hidden">
                <Photo src={s.image} alt={s.alt} className="aspect-[16/9]" rounded="rounded-none" sizes="(min-width: 768px) 25vw, 100vw" />
                <div className="p-5">
                  <p className="text-sm font-semibold text-accent">Step {i + 1}</p>
                  <h3 className="mt-1 text-lg font-bold">{s.title}</h3>
                  <p className="mt-1 text-sm text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10 grid items-center gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-2xl font-bold">Know your goat</h3>
              <p className="mt-2 text-muted">
                Every product and every order shows its batch: where the goats were raised, the breed, the vet check and the slaughter date. Proof, not just promises.
              </p>
            </div>
            <TraceCard />
          </div>
        </div>
      </section>

      {/* PLANNER TEASER */}
      <section className="container py-16">
        <div className="grid items-center gap-8 rounded-card bg-gardens p-8 text-cream md:grid-cols-[1.3fr_1fr] md:p-12">
          <div>
            <p className="eyebrow mb-2 text-accent">Choma Planner</p>
            <h2 className="text-3xl font-bold text-cream md:text-4xl">Hosting 20 people? Let us plan it.</h2>
            <p className="mt-3 text-cream/80">Tell us how many guests and how hungry they are. We&apos;ll recommend the kilos, cuts and sides — and build the order for you.</p>
            <Link href="/market/planner" className="btn-primary mt-6">Plan my choma</Link>
          </div>
          <Photo src="/images/market/choma1.webp" alt="Goat ribs roasting on a charcoal grill" className="aspect-[4/3]" />
        </div>
      </section>

      {/* THREE DOORS */}
      <section className="bg-primary-dark py-16 text-cream">
        <div className="container">
          <div className="mb-8 max-w-2xl">
            <p className="eyebrow mb-2">One group, many businesses</p>
            <h2 className="text-3xl font-bold text-cream md:text-4xl">Kilele means &ldquo;peak&rdquo;. We aim for it in everything we do.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { href: "/market", title: "Kilele Farms", text: "Kitui Galla mbuzi, cuts, combos and breeding stock.", cta: "Order produce", cls: "bg-farms", image: "/images/farm/buck2.webp", art: "goat" as const },
              { href: "/chill-spot", title: "Kilele Chill Spot", text: "Our choma lounge and park & chill spot — opening soon. Get on the invite list.", cta: "Get an invite", cls: "bg-gardens", image: "", art: "lounge" as const },
              { href: "/wines", title: "Kilele Wines", text: "Wines & spirits — coming soon.", cta: "Take a look", cls: "bg-[#4A2A5E]", image: "/images/wines/banner.webp", art: "drink" as const },
              { href: "/digital-solutions", title: "Digital Solutions", text: "Websites, web apps, business systems and client portals. We built this site — get yours.", cta: "See our work", cls: "bg-systems", image: "/images/digital-solutions/dencast-global/desktop-and-mobile.webp", art: "systems" as const },
            ].map((d) => (
              <Link key={d.href} href={d.href} className={`group flex flex-col overflow-hidden rounded-card ${d.cls} ring-1 ring-white/10`}>
                {d.image ? (
                  <Photo src={d.image} alt="" className="aspect-[16/10]" rounded="rounded-none" sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw" />
                ) : (
                  <Art kind={d.art} label="" className="aspect-[16/10]" rounded="rounded-none" />
                )}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-2xl font-bold tracking-wide text-cream">{d.title}</h3>
                  <p className="mt-2 flex-1 text-cream/80">{d.text}</p>
                  <span className="mt-4 font-semibold text-accent group-hover:underline">{d.cta} →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* DELIVERY PROMISE */}
      <section className="container py-16">
        <SectionHeading eyebrow="Delivery" title="Saturday delivery, clear prices" />
        <div className="grid gap-4 md:grid-cols-3">
          {zones.map((z) => (
            <div key={z.id} className="card p-6">
              <h3 className="text-lg font-bold">{z.name}</h3>
              <p className="mt-1 text-sm text-muted">{z.areas.join(", ")}</p>
              <p className="mt-3 font-semibold">
                {z.fee === 0 ? "Free" : kes(z.fee)}
                {z.freeAbove && <span className="font-normal text-muted"> · free above {kes(z.freeAbove)}</span>}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted">Outside these areas? <Link href="/contact" className="underline">Ask for a quote on WhatsApp</Link>.</p>
      </section>

      {/* JOURNAL */}
      {posts.length > 0 && (
        <section className="bg-sand/60 py-16">
          <div className="container">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading eyebrow="Journal" title="Building Kilele, in the open" />
              <Link href="/journal" className="mb-8 font-semibold text-primary hover:underline">All posts →</Link>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {posts.map((p) => (
                <Link key={p.slug} href={`/journal/${p.slug}`} className="card group p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent">{p.category}</p>
                  <h3 className="mt-2 text-lg font-bold group-hover:underline">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted">{p.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CLUB */}
      <section id="club" className="bg-primary py-16">
        <div className="container grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="eyebrow mb-2">{clubOffer.headline}</p>
            <h2 className="text-3xl font-bold text-cream md:text-4xl">Be first to every Saturday Drop.</h2>
            <p className="mt-3 text-cream/80">
              Members hear about each drop before anyone else, get first pick of whole goats, and get {clubOffer.reward}.
            </p>
          </div>
          <ClubSignup dark source="home" />
        </div>
      </section>
    </>
  );
}
