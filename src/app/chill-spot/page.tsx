import type { Metadata } from "next";
import { Art } from "@/components/Art";
import { ClubSignup } from "@/components/ClubSignup";
import { SectionHeading } from "@/components/SectionHeading";
import { features } from "@/config/site";

export const metadata: Metadata = {
  title: "Kilele Chill Spot — choma lounge and park & chill spot (opening soon)",
  description:
    "Kilele Chill Spot is our upcoming choma lounge and park & chill spot: Kitui Galla nyama choma from our own farm, lawns, family days and events. Get an invite to the soft opening.",
};

const experiences = [
  { title: "Nyama choma from our farm", text: "Kitui Galla goat raised by Kilele Farms, roasted over charcoal while you relax.", art: "fire" as const },
  { title: "Family days", text: "Lawns, shade and space for children to play on weekends.", art: "lounge" as const },
  { title: "Events & private hire", text: "Birthdays, team building, small weddings and ruracio gatherings.", art: "box" as const },
  { title: "Quiet escape", text: "Shaded seating and fresh air — a calm place to unwind or work.", art: "farm" as const },
];

export default function ChillSpotPage() {
  return (
    <>
      <section className="bg-gardens text-cream">
        <div className="container grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="eyebrow mb-3">Kilele Chill Spot · {features.gardensOpen ? "Now open" : "Opening soon"}</p>
            <h1 className="text-4xl font-bold text-cream md:text-5xl">Choma, fresh air and good company.</h1>
            <p className="mt-4 text-lg text-cream/80">
              We&apos;re building a park & chill spot where the nyama choma comes straight from our own farm. Help us choose the location — and get an invite to the soft opening.
            </p>
            <a href="#invite" className="btn-primary mt-8">Get an invite</a>
          </div>
          <Art kind="lounge" label="Kilele Chill Spot concept illustration" className="aspect-[4/3]" />
        </div>
      </section>

      <section className="container py-16">
        <SectionHeading eyebrow="What to expect" title="Built around the fire" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {experiences.map((x) => (
            <div key={x.title} className="card overflow-hidden">
              <Art kind={x.art} label="" className="aspect-[16/10]" rounded="rounded-none" />
              <div className="p-5">
                <h3 className="text-lg font-bold">{x.title}</h3>
                <p className="mt-1 text-sm text-muted">{x.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-sand/60 py-16">
        <div className="container">
          <SectionHeading eyebrow="Build progress" title="Follow the build" intro="We'll share every step in the Journal: choosing the site, landscaping, the first grill. Location decision: Ruaka / Kiambu Road or Utawala — your sign-ups help us decide." />
          <ol className="grid gap-4 md:grid-cols-4">
            {["Choose location", "Lease & licences", "Build & landscape", "Soft opening"].map((s, i) => (
              <li key={s} className={`rounded-card p-5 ${i === 0 ? "bg-gardens text-cream" : "bg-white ring-1 ring-black/5"}`}>
                <p className={`text-sm font-semibold ${i === 0 ? "text-accent" : "text-muted"}`}>Step {i + 1}{i === 0 ? " · now" : ""}</p>
                <p className={`mt-1 text-lg font-bold ${i === 0 ? "text-cream" : "text-primary"}`}>{s}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="invite" className="container scroll-mt-28 py-16">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold">Get an invite to the soft opening</h2>
            <p className="mt-3 text-muted">
              Tell us where you live. The neighbourhood with the most sign-ups helps decide where Kilele Chill Spot opens. You&apos;ll also join the Mbuzi Club for Saturday Drop alerts.
            </p>
          </div>
          <ClubSignup source="gardens-invite" />
        </div>
      </section>
    </>
  );
}
