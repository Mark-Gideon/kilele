import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/SectionHeading";
import { ScreenshotGallery } from "@/components/ScreenshotGallery";
import { QuoteForm } from "@/components/QuoteForm";
import { capabilities, clientProjects, packages, processSteps } from "@/data/systems";

export const metadata: Metadata = {
  title: "Kilele Digital Solutions — websites, web apps and business systems in Kenya",
  description:
    "We design and build websites, web applications, business systems, client portals, and custom software solutions tailored to your organization's needs.",
};

export default function DigitalSolutionsPage() {
  return (
    <>
      {/* HERO */}
      <section className="bg-systems text-cream">
        <div className="container grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="eyebrow mb-3">Kilele Digital Solutions</p>
            <h1 className="text-4xl font-bold text-cream md:text-5xl">Digital Solutions</h1>
            <p className="mt-5 text-lg text-cream/85 md:text-xl">
              We design and build websites, web applications, business systems, client portals, and custom software solutions tailored to your organization&apos;s needs.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#quote" className="btn-primary">Get a quote</a>
              <a href="#work" className="btn-outline text-cream">See our work</a>
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-[1600/1130] overflow-hidden rounded-card shadow-2xl ring-1 ring-white/10">
              <Image
                src="/images/digital-solutions/timsales/desktop-and-mobile.webp"
                alt="A website by Kilele Digital Solutions shown on desktop and mobile"
                fill
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE BUILD */}
      <section className="container py-14">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {capabilities.map((c) => (
            <li key={c.name} className="card p-5">
              <h2 className="text-lg font-bold text-systems">{c.name}</h2>
              <p className="mt-1 text-sm text-muted">{c.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* PORTFOLIO */}
      <section id="work" className="scroll-mt-28 pb-6">
        <div className="container">
          <SectionHeading eyebrow="Portfolio" title="Websites we've built" intro="A selection of client projects, grouped by industry." />
          <nav aria-label="Projects" className="-mt-2 mb-10 flex flex-wrap gap-2">
            {clientProjects.map((p) => (
              <a key={p.id} href={`#${p.id}`} className="chip">
                {p.category} · {p.client}
              </a>
            ))}
          </nav>
        </div>

        <div className="space-y-6">
          {clientProjects.map((p, idx) => (
            <article key={p.id} id={p.id} className={`scroll-mt-28 bg-gradient-to-br ${p.accent} py-14 text-cream`} aria-labelledby={`${p.id}-title`}>
              <div className={`container grid items-start gap-10 lg:grid-cols-[1fr_1.35fr] ${idx % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <div>
                  <p className="eyebrow">{p.category}</p>
                  <h3 id={`${p.id}-title`} className="mt-2 text-3xl font-bold text-cream md:text-4xl">{p.client}</h3>
                  <p className="mt-1 font-semibold text-cream/80">{p.sector}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <li key={t} className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-cream">{t}</li>
                    ))}
                  </ul>
                  <p className="mt-5 text-cream/85">{p.summary}</p>
                  <h4 className="mt-6 text-sm font-semibold uppercase tracking-widest text-accent">What we built</h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-cream/90">
                    {p.built.map((b) => (
                      <li key={b} className="flex gap-2">
                        <span aria-hidden="true" className="text-accent">✓</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn-primary mt-7">
                    Visit {p.urlLabel} ↗
                  </a>
                </div>
                <ScreenshotGallery client={p.client} shots={p.shots} />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SYSTEMS — coming soon */}
      <section id="systems" className="container scroll-mt-28 py-16">
        <SectionHeading eyebrow="Systems" title="Business systems & client portals" intro="Bookings, inventory, records, M-Pesa payments, dashboards and secure client portals — built around how your organization works." />
        <div className="relative overflow-hidden rounded-card bg-gradient-to-br from-systems to-[#2D4E7E] px-6 py-16 text-center text-cream md:py-24">
          <svg viewBox="0 0 24 24" className="mx-auto h-12 w-12 text-accent" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <circle cx="8.5" cy="10" r="1.5" />
            <path d="M21 16l-5-5-8 8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <p className="mt-4 font-heading text-2xl font-bold md:text-3xl">Images coming soon</p>
          <p className="mx-auto mt-2 max-w-xl text-cream/80">
            Screenshots of the systems we&apos;ve built will be added here shortly. In the meantime, ask us for a demo.
          </p>
          <a href="#quote" className="btn-primary mt-6">Request a demo</a>
        </div>
      </section>

      {/* PACKAGES */}
      <section className="bg-sand/60 py-16">
        <div className="container">
          <SectionHeading eyebrow="Packages" title="Choose a starting point" intro="Every project is tailored — these packages make it easy to start the conversation." />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {packages.map((p) => (
              <div key={p.id} className={`card flex flex-col p-6 ${p.highlight ? "ring-2 ring-systems" : ""}`}>
                {p.highlight && <span className="mb-2 w-fit rounded-full bg-systems px-2.5 py-0.5 text-xs font-semibold text-cream">Most popular</span>}
                <h3 className="text-xl font-bold text-systems">{p.name}</h3>
                <p className="mt-1 text-sm text-muted">{p.forWho}</p>
                <ul className="mt-4 flex-1 space-y-2 text-sm">
                  {p.includes.map((i) => (
                    <li key={i} className="flex gap-2">
                      <span aria-hidden="true" className="text-success">✓</span>
                      {i}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 font-semibold">{p.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="container py-16">
        <SectionHeading eyebrow="How we work" title="Discover → Design → Build → Launch → Care" />
        <ol className="grid gap-4 md:grid-cols-5">
          {processSteps.map((s, i) => (
            <li key={s.step} className="card p-5">
              <p className="text-sm font-semibold text-accent">{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-1 text-lg font-bold text-systems">{s.step}</p>
              <p className="mt-1 text-sm text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* QUOTE */}
      <section id="quote" className="scroll-mt-28 bg-systems py-16 text-cream">
        <div className="container grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-cream">Tell us about your project</h2>
            <p className="mt-3 text-cream/80">We reply within one working day with questions or a quote.</p>
          </div>
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
