import type { Metadata } from "next";
import { ChomaPlanner } from "@/components/ChomaPlanner";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Choma Planner — how much nyama choma per guest?",
  description: "Tell us how many guests are coming and we'll calculate the kilos of goat, kachumbari, charcoal and drinks — then build your order.",
};

export default function PlannerPage() {
  return (
    <div className="container py-12">
      <SectionHeading
        as="h1"
        eyebrow="Choma Planner"
        title="How much nyama choma do you need?"
        intro="Set your guest list and appetite. We'll do the maths and build a ready-made order you can adjust."
      />
      <ChomaPlanner />
    </div>
  );
}
