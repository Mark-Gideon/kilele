import Link from "next/link";
import { Art } from "@/components/Art";
import { DropStrip } from "@/components/DropStrip";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";
import { ClubSignup } from "@/components/ClubSignup";
import { TraceCard } from "@/components/TraceCard";
import { categories, products } from "@/data/products";
import { publishedPosts } from "@/data/posts";
import { clubOffer, orderRules, zones } from "@/config/site";
import { kes } from "@/lib/format";

export const revalidate = 3600; // refresh drop data hourly

const journey = [
  { title: "Raised in Kitui", text: "Galla and Galla × Boer goats browsing natural bush on our farm.", art: "farm" as const },
  { title: "Vet-checked", text: "Every batch is checked by a registered vet before slaughter.", art: "goat" as const },
  { title: "Slaughtered & cut", text: "At a licensed slaughterhouse, then cut to your order.", art: "ribs" as const },
  { title: "Delivered Saturday", text: "In insulated boxes to your door, in your chosen slot.", art: "box" as const },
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
          <div className="relative">
            <Art kind="fire" label="Charcoal fire illustration (photo or video to come)" className="aspect-[5/4]" />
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
                <Art kind={c.art} label="" className="aspect-[16/10]" rounded="rounded-none" />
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
                <Art kind={s.art} label="" className="aspect-[16/9]" rounded="rounded-none" />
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
          <Art kind="ribs" label="" className="aspect-[4/3]" />
        </div>
      </section>

      {/* THREE DOORS */}
      <section className="bg-primary-dark py-16 text-cream">
        <div className="container">
          <div className="mb-8 max-w-2xl">
            <p className="eyebrow mb-2">One group, three businesses</p>
            <h2 className="text-3xl font-bold text-cream md:text-4xl">Kilele means &ldquo;peak&rdquo;. We aim for it in everything we do.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { href: "/market", title: "Kilele Farms", text: "Kitui Galla mbuzi, cuts, combos and breeding stock.", cta: "Order produce", cls: "bg-farms", art: "goat" as const },
              { href: "/gardens", title: "Kilele Gardens", text: "Our choma lounge and park & chill spot — opening soon. Get on the invite list.", cta: "Get an invite", cls: "bg-gardens", art: "lounge" as const },
              { href: "/systems", title: "Kilele Systems", text: "Websites and business systems with M-Pesa. We built this site — get yours.", cta: "Get a website", cls: "bg-systems", art: "systems" as const },
            ].map((d) => (
              <Link key={d.href} href={d.href} className={`group flex flex-col overflow-hidden rounded-card ${d.cls} ring-1 ring-white/10`}>
                <Art kind={d.art} label="" className="aspect-[16/9]" rounded="rounded-none" />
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
