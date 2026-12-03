import type { Metadata } from "next";
import Link from "next/link";
import { Art } from "@/components/Art";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About Kilele Group",
  description: "Kilele means 'peak' in Swahili. Kilele Group runs Kilele Farms, Kilele Chill Spot, Kilele Wines and Kilele Digital Solutions.",
};

const values = [
  { title: "Quality", text: "We aim for the peak — in a cut of meat, an afternoon at the Chill Spot or a line of code." },
  { title: "Honesty", text: "Traceable meat, clear prices and weights confirmed after cutting." },
  { title: "Community", text: "We build in the open and grow with our neighbours, customers and farmers." },
  { title: "Growth", text: "Each Kilele business helps the others grow — and helps our customers grow too." },
];

export default function AboutPage() {
  return (
    <>
      <section className="container grid items-center gap-10 py-16 md:grid-cols-2">
        <div>
          <p className="eyebrow mb-2">About us</p>
          <h1 className="text-4xl font-bold md:text-5xl">Kilele means &ldquo;peak&rdquo;.</h1>
          <p className="mt-4 text-lg text-muted">
            In Swahili, <em>kilele</em> (kee-LEH-leh) is the summit — the highest point. Everything we do, whether raising livestock, creating spaces to relax or building technology, aims for that standard.
          </p>
        </div>
        <Art kind="farm" label="Kilele peak illustration" className="aspect-[4/3]" />
      </section>

      <section className="bg-sand/60 py-16">
        <div className="container">
          <SectionHeading eyebrow="One group" title="Three businesses that help each other" />
          <div className="grid gap-6 md:grid-cols-3">
            <Link href="/market" className="card p-6"><h3 className="text-xl font-bold">Kilele Farms</h3><p className="mt-2 text-muted">Galla goats raised in Kitui County and sold fresh through the Kilele Farms Market.</p></Link>
            <Link href="/chill-spot" className="card p-6"><h3 className="text-xl font-bold text-gardens">Kilele Chill Spot</h3><p className="mt-2 text-muted">Our upcoming choma lounge and park &amp; chill spot, serving meat from our own farm.</p></Link>
            <Link href="/digital-solutions" className="card p-6"><h3 className="text-xl font-bold text-systems">Kilele Digital Solutions</h3><p className="mt-2 text-muted">Websites and business systems — including the one you&apos;re using now.</p></Link>
          </div>
        </div>
      </section>

      <section className="container py-16">
        <SectionHeading eyebrow="Our values" title="What we stand for" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.title} className="card p-6">
              <h3 className="text-lg font-bold">{v.title}</h3>
              <p className="mt-2 text-sm text-muted">{v.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
