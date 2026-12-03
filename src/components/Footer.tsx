import Link from "next/link";
import { Logo } from "@/components/Logo";
import { site, zones } from "@/config/site";

const cols = [
  {
    title: "Kilele Farms Market",
    links: [
      { href: "/market", label: "Shop all" },
      { href: "/market/category/fresh-cuts", label: "Fresh cuts" },
      { href: "/market/product/whole-galla-mbuzi", label: "Whole goat" },
      { href: "/market/category/combos", label: "Choma combos" },
      { href: "/market/planner", label: "Choma Planner" },
      { href: "/order", label: "Track an order" },
    ],
  },
  {
    title: "Kilele Group",
    links: [
      { href: "/about", label: "About Kilele" },
      { href: "/chill-spot", label: "Kilele Chill Spot" },
      { href: "/wines", label: "Kilele Wines" },
      { href: "/digital-solutions", label: "Digital Solutions" },
      { href: "/journal", label: "Journal" },
      { href: "/club", label: "Mbuzi Club" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "/policies/delivery", label: "Delivery & refunds" },
      { href: "/policies/privacy", label: "Privacy policy" },
      { href: "/policies/terms", label: "Terms" },
      { href: "/areas/ruaka", label: "Ruaka" },
      { href: "/areas/kiambu-road", label: "Kiambu Road" },
      { href: "/areas/utawala", label: "Utawala" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-primary-dark text-cream">
      <div className="container grid gap-10 py-14 md:grid-cols-[1.3fr_repeat(3,1fr)]">
        <div className="space-y-4">
          <Logo reversed />
          <p className="max-w-xs text-sm text-cream/75">{site.tagline}</p>
          <ul className="space-y-1.5 text-sm text-cream/85">
            <li>
              <a href={site.phoneHref} className="hover:text-accent">{site.phone}</a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-accent">{site.email}</a>
            </li>
            <li>{site.hours}</li>
            <li>Farm: {site.farmLocation}</li>
          </ul>
          <ul className="flex flex-wrap gap-3 pt-1 text-sm">
            {Object.entries(site.social).map(([name, href]) => (
              <li key={name}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="capitalize text-cream/75 hover:text-accent">
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h2 className="mb-3 font-heading text-sm font-semibold uppercase tracking-widest text-cream">{c.title}</h2>
            <ul className="space-y-2 text-sm">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-cream/75 hover:text-accent">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-2 py-5 text-xs text-cream/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. Delivery zones: {zones.filter((z) => z.id !== "pickup").map((z) => z.areas.join(", ")).join(" · ")}.
          </p>
          <p>Meat slaughtered at a licensed slaughterhouse and vet-inspected. Licence details: [to be added].</p>
        </div>
      </div>
    </footer>
  );
}
