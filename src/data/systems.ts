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

/* ------------------------------------------------------------------ */
/* DIGITAL SOLUTIONS — client case studies (screenshots in            */
/* /public/images/digital-solutions/<client>/, names match the page). */
/* ------------------------------------------------------------------ */

export type Shot = { src: string; caption: string };

export type ClientProject = {
  id: string;
  client: string;
  url: string;
  urlLabel: string;
  sector: string;
  category: string;
  tags: string[];
  summary: string;
  built: string[];
  shots: Shot[];
  accent: string; // background tint for the section
};

const ds = (client: string, file: string) => `/images/digital-solutions/${client}/${file}.webp`;

export const clientProjects: ClientProject[] = [
  {
    id: "dencast-global",
    client: "Dencast Global",
    url: "https://dencastglobal.co.ke",
    urlLabel: "dencastglobal.co.ke",
    sector: "Videography production & creative agency",
    category: "Creative & media",
    tags: ["Creative agency", "Video production", "Portfolio showcase"],
    summary:
      "A website for a videography production and creative agency, built to put their films and campaigns front and centre and turn visitors into project enquiries.",
    built: [
      "Cinematic homepage hero introducing the agency",
      "Portfolio showcase with work grouped by category",
      "Services pages for documentaries, live events, photography and more",
      "About section telling the team's story",
      "Fully responsive on desktop, tablet and mobile",
    ],
    shots: [
      { src: ds("dencast-global", "homepage-hero"), caption: "Homepage hero" },
      { src: ds("dencast-global", "portfolio-showcase"), caption: "Portfolio showcase" },
      { src: ds("dencast-global", "services"), caption: "Services" },
      { src: ds("dencast-global", "about"), caption: "About" },
      { src: ds("dencast-global", "desktop-and-mobile"), caption: "Desktop and mobile" },
    ],
    accent: "from-[#1B2A6B] to-[#3A2A7A]",
  },
  {
    id: "dennis-machio",
    client: "Dennis Machio",
    url: "https://dennismachio.com",
    urlLabel: "dennismachio.com",
    sector: "Personal portfolio for a content creator",
    category: "Personal brand",
    tags: ["Portfolio", "Content management", "Personal brand"],
    summary:
      "A personal portfolio for a storyteller and content producer — presenting his services, initiatives and work, and making it easy for brands to get in touch.",
    built: [
      "Bold homepage hero for a personal brand",
      "Services section for content production and strategy",
      "Initiatives showcase linking to related projects",
      "Contact page built for collaboration requests",
      "Fully responsive on desktop and mobile",
    ],
    shots: [
      { src: ds("dennis-machio", "heropage"), caption: "Homepage hero" },
      { src: ds("dennis-machio", "services"), caption: "Services" },
      { src: ds("dennis-machio", "initiatives"), caption: "Initiatives" },
      { src: ds("dennis-machio", "contact"), caption: "Contact" },
      { src: ds("dennis-machio", "desktop-and-mobile"), caption: "Desktop and mobile" },
    ],
    accent: "from-[#3A0E14] to-[#6B1A22]",
  },
  {
    id: "planted",
    client: "plantED",
    url: "https://planted.co.ke",
    urlLabel: "planted.co.ke",
    sector: "Agricultural scientists — avocado orchards",
    category: "Agriculture",
    tags: ["Agriculture", "Avocado orchards", "Projects & impact"],
    summary:
      "A website for a team of agricultural scientists who plan and plant avocado orchards — explaining their process from grafted seedling to first harvest and showing their projects and impact.",
    built: [
      "Homepage presenting the orchard planning service",
      "\"From grafted seedling to first harvest\" process section",
      "Impact figures and client testimonials",
      "Recent projects gallery",
      "Fully responsive on desktop and mobile",
    ],
    shots: [
      { src: ds("planted", "planted-2"), caption: "Homepage" },
      { src: ds("planted", "planted-3"), caption: "Seedling to harvest" },
      { src: ds("planted", "planted-4"), caption: "Impact & testimonials" },
      { src: ds("planted", "planted-5"), caption: "Recent projects" },
      { src: ds("planted", "planted-1"), caption: "Desktop and mobile" },
    ],
    accent: "from-[#1F4D2A] to-[#2F6B3A]",
  },
  {
    id: "timsales",
    client: "Timsales Limited",
    url: "https://timsaleslimited.netlify.app",
    urlLabel: "timsaleslimited.netlify.app",
    sector: "Corporate website — timber & wood products",
    category: "Corporate & manufacturing",
    tags: ["Corporate", "Timber & wood", "Product catalogue"],
    summary:
      "A corporate website for a timber and wood products manufacturer, presenting the company, its product range and where its materials are used.",
    built: [
      "Corporate homepage with a strong brand statement",
      "Products section for plywood, fibreboards, chipboards and more",
      "Applications section: construction, furniture, interiors and joinery",
      "About page covering the company's history and experience",
      "Fully responsive on desktop and mobile",
    ],
    shots: [
      { src: ds("timsales", "homepage"), caption: "Homepage" },
      { src: ds("timsales", "products"), caption: "Products" },
      { src: ds("timsales", "applications"), caption: "Applications" },
      { src: ds("timsales", "about"), caption: "About" },
      { src: ds("timsales", "desktop-and-mobile"), caption: "Desktop and mobile" },
    ],
    accent: "from-[#2A3A12] to-[#4A5A1A]",
  },
];

/** What Kilele Digital Solutions builds. */
export const capabilities = [
  { name: "Websites", text: "Fast, mobile-first sites that turn visitors into customers." },
  { name: "Web applications", text: "Interactive tools and platforms that run in the browser." },
  { name: "Business systems", text: "Bookings, inventory, records, payments (M-Pesa) and reports." },
  { name: "Client portals", text: "Secure logins where your clients see orders, documents and progress." },
  { name: "Custom software", text: "Solutions designed around how your organization actually works." },
];
