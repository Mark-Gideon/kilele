/**
 * SATURDAY DROP + TRACEABILITY DATA (sample)
 * In production this comes from the Supabase `batches` table,
 * created by staff in the admin for each weekly drop.
 * `isSample: true` shows a "sample" label so visitors are never misled.
 */

export type Batch = {
  id: string;
  dropDate: string; // ISO date of the Saturday delivery
  cutoff: string; // human text
  goats: number;
  breed: string;
  farm: string;
  ageRange: string;
  vetCheckDate: string;
  vetNote: string;
  slaughterhouse: string;
  slaughterDate: string;
  kgAvailable: number;
  kgSold: number;
  isSample: boolean;
};

function nextSaturday(from = new Date()): Date {
  const d = new Date(from);
  const day = d.getDay(); // 0 Sun ... 6 Sat
  const add = (6 - day + 7) % 7 || 7;
  d.setDate(d.getDate() + add);
  return d;
}

const iso = (d: Date) => d.toISOString().slice(0, 10);
const minusDays = (d: Date, n: number) => {
  const c = new Date(d);
  c.setDate(c.getDate() - n);
  return c;
};

export function currentBatch(): Batch {
  const sat = nextSaturday();
  return {
    id: `KF-${iso(sat).replace(/-/g, "")}`,
    dropDate: iso(sat),
    cutoff: "Thursday 6:00pm",
    goats: 18,
    breed: "Kitui Galla & Galla × Boer",
    farm: "Kilele Farms, Kitui County",
    ageRange: "10–14 months",
    vetCheckDate: iso(minusDays(sat, 3)),
    vetNote: "Ante-mortem check by a registered veterinarian",
    slaughterhouse: "Licensed slaughterhouse — name to be confirmed",
    slaughterDate: iso(minusDays(sat, 1)),
    kgAvailable: 220,
    kgSold: 134,
    isSample: true,
  };
}

export function formatDate(isoDate: string, opts: Intl.DateTimeFormatOptions = { weekday: "short", day: "numeric", month: "short" }) {
  return new Date(isoDate + "T12:00:00").toLocaleDateString("en-KE", opts);
}
