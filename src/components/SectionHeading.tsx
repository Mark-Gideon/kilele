export function SectionHeading({
  eyebrow,
  title,
  intro,
  center = false,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  center?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <div className={`mb-8 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
      <Tag className={Tag === "h1" ? "text-4xl font-bold md:text-5xl" : "text-3xl font-bold md:text-4xl"}>{title}</Tag>
      {intro && <p className="mt-3 text-lg text-muted">{intro}</p>}
    </div>
  );
}
