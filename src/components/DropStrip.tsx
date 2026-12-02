import Link from "next/link";
import { currentBatch, formatDate } from "@/data/batches";
import { features } from "@/config/site";

/** Live "Saturday Drop" strip — reads the current batch. */
export function DropStrip() {
  const b = currentBatch();
  const left = Math.max(b.kgAvailable - b.kgSold, 0);
  const pct = Math.min(100, Math.round((b.kgSold / b.kgAvailable) * 100));

  if (!features.shopLive) {
    return (
      <section className="bg-accent/15">
        <div className="container flex flex-col items-center justify-between gap-3 py-4 text-center md:flex-row md:text-left">
          <p className="font-semibold text-primary-dark">First Saturday Drop coming soon · Kitui Galla mbuzi, vet-checked and delivered fresh</p>
          <Link href="/club" className="btn-dark">Get first access</Link>
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Next Saturday Drop" className="bg-accent/15">
      <div className="container grid items-center gap-4 py-4 md:grid-cols-[1fr_auto]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-gardens">
            Next drop · {formatDate(b.dropDate, { weekday: "long", day: "numeric", month: "long" })}
            {b.isSample && <span className="ml-2 rounded bg-white px-1.5 py-0.5 text-[10px] tracking-normal text-muted">sample data</span>}
          </p>
          <p className="mt-1 text-[15px] text-primary-dark">
            <strong>{b.goats} {b.breed} goats</strong> · vet-checked · <strong>{left} kg left</strong> · order by {b.cutoff}
          </p>
          <div className="mt-2 h-2 w-full max-w-md overflow-hidden rounded-full bg-white" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Share of this drop already ordered">
            <div className="h-full rounded-full bg-gardens" style={{ width: `${pct}%` }} />
          </div>
        </div>
        <Link href="/market" className="btn-dark">Pre-order for Saturday</Link>
      </div>
    </section>
  );
}
