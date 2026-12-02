/** KILELE SYSTEMS — packages and process (draft; set prices before launch). */

export type Package = {
  id: string;
  name: string;
  price: string; // e.g. "From KES 35,000" or "Quoted per project"
  forWho: string;
  includes: string[];
  highlight?: boolean;
};

export const packages: Package[] = [
  {
    id: "starter",
    name: "Starter Website",
    price: "Price on request",
    forWho: "Small businesses getting online for the first time",
    includes: ["3–5 pages, mobile friendly", "Contact form + WhatsApp button", "Google Business Profile setup", "Basic SEO"],
  },
  {
    id: "business",
    name: "Business Website",
    price: "Price on request",
    forWho: "Growing businesses that need more pages and features",
    includes: ["Up to 10 pages", "Blog, gallery or portfolio", "Booking or enquiry forms", "Analytics + SEO setup"],
    highlight: true,
  },
  {
    id: "system",
    name: "Business System",
    price: "Quoted per project",
    forWho: "Operations that need custom software",
    includes: ["Custom web app (bookings, inventory, records)", "M-Pesa payments (Daraja)", "Dashboards and reports", "Staff logins and roles"],
  },
  {
    id: "care",
    name: "Care Plan",
    price: "Monthly — price on request",
    forWho: "Every site we build, kept fast and safe",
    includes: ["Hosting and backups", "Updates and security", "Small edits each month", "Monthly report"],
  },
];

export const processSteps = [
  { step: "Discover", text: "We learn your business, customers and goals." },
  { step: "Design", text: "Page structure and look, agreed before we build." },
  { step: "Build", text: "Fast, mobile-first code with the features you need." },
  { step: "Launch", text: "Domain, hosting, analytics and Google set up." },
  { step: "Care", text: "Ongoing updates, support and improvements." },
];

/** Portfolio — add client projects here (with their permission). */
export const portfolio = [
  {
    name: "Kilele Farms Market",
    sector: "Agribusiness · e-commerce",
    summary: "Our own farm-to-plate shop: Saturday Drops, traceability, M-Pesa STK Push and WhatsApp ordering.",
    href: "/market",
  },
];
