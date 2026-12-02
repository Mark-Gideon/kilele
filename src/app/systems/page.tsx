import type { Metadata } from "next";
import Link from "next/link";
import { Art } from "@/components/Art";
import { SectionHeading } from "@/components/SectionHeading";
import { packages, portfolio, processSteps } from "@/data/systems";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Kilele Systems — websites and business systems in Kenya",
  description:
    "Kilele Systems builds fast, mobile-first websites and custom business systems with M-Pesa payments for Kenyan businesses: agribusiness, hospitality, schools and SMEs.",
};

export default function SystemsPage() {
  return (
    <>
      <section className="bg-systems text-cream">
        <div className="container grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="eyebrow mb-3">Kilele Systems</p>
            <h1 className="text-4xl font-bold text-cream md:text-5xl">Websites and systems that take your business to its peak.</h1>
            <p className="mt-4 text-lg text-cream/80">
              We design and build fast, mobile-first websites and custom business systems — with M-Pesa, WhatsApp and the tools Kenyan customers actually use.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#quote" className="btn-primary">Get a quote</a>
              <Link href="/market" className="btn-outline text-cream">See our own shop</Link>
            </div>
          </div>
          <Art kind="systems" label="Kilele Systems illustration" className="aspect-[4/3]" />
        </div>
      </section>

      <section className="container py-16">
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
      </section>

      <section className="bg-sand/60 py-16">
        <div className="container">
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
        </div>
      </section>

      <section className="container py-16">
        <SectionHeading eyebrow="Portfolio" title="Recent work" />
        <div className="grid gap-6 md:grid-cols-3">
          {portfolio.map((p) => (
            <Link key={p.name} href={p.href} className="card group p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">{p.sector}</p>
              <h3 className="mt-2 text-xl font-bold text-systems group-hover:underline">{p.name}</h3>
              <p className="mt-2 text-sm text-muted">{p.summary}</p>
            </Link>
          ))}
          <div className="rounded-card border-2 border-dashed border-black/10 p-6 text-sm text-muted">
            Client case studies will be added here, with each client&apos;s permission.
          </div>
        </div>
      </section>

      <section id="quote" className="bg-systems py-16 text-cream scroll-mt-28">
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
