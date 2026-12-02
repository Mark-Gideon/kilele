import type { Metadata } from "next";
import { ClubSignup } from "@/components/ClubSignup";
import { clubOffer } from "@/config/site";

export const metadata: Metadata = {
  title: "Join the Kitui Mbuzi Club",
  description: `Be first to every Saturday Drop of Kitui Galla goat meat, get first pick of whole goats and ${clubOffer.reward}.`,
};

const perks = [
  { title: clubOffer.reward, text: "Applied automatically at checkout on your first order." },
  { title: "First to know", text: "A WhatsApp alert before every Saturday Drop opens to the public." },
  { title: "First pick of whole goats", text: "Members get first choice of prime goats for events." },
  { title: "Invite & earn", text: "Share your link — when neighbours join, you get free delivery on a drop." },
];

export default function ClubPage() {
  return (
    <div className="bg-primary text-cream">
      <div className="container grid gap-12 py-16 md:grid-cols-2 md:py-24">
        <div>
          <p className="eyebrow mb-3">Kilele Farms Market</p>
          <h1 className="text-4xl font-bold text-cream md:text-5xl">{clubOffer.headline}</h1>
          <p className="mt-4 text-lg text-cream/80">Fresh Kitui Galla mbuzi sells out in limited weekly batches. Members hear first.</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {perks.map((p) => (
              <li key={p.title} className="rounded-card bg-white/10 p-5">
                <p className="font-heading text-lg font-bold text-accent">{p.title}</p>
                <p className="mt-1 text-sm text-cream/80">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="self-center rounded-card bg-white/5 p-6 md:p-8">
          <ClubSignup dark source="club-page" />
        </div>
      </div>
    </div>
  );
}
