import { currentBatch, formatDate, type Batch } from "@/data/batches";

/** "Know Your Goat" traceability card. */
export function TraceCard({ batch = currentBatch(), compact = false }: { batch?: Batch; compact?: boolean }) {
  const rows: [string, string][] = [
    ["Batch", batch.id],
    ["Farm", batch.farm],
    ["Breed", batch.breed],
    ["Age", batch.ageRange],
    ["Vet check", `${formatDate(batch.vetCheckDate)} · ${batch.vetNote}`],
    ["Slaughtered", `${formatDate(batch.slaughterDate)} · ${batch.slaughterhouse}`],
  ];
  return (
    <section className="rounded-card border-2 border-dashed border-primary/30 bg-white p-5" aria-label="Know your goat">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 className="text-lg font-bold">Know your goat</h3>
        {batch.isSample && <span className="rounded bg-sand px-2 py-0.5 text-[11px] font-semibold text-muted">sample</span>}
      </div>
      <dl className={`grid gap-x-4 gap-y-2 text-sm ${compact ? "" : "sm:grid-cols-2"}`}>
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{k}</dt>
            <dd className="text-ink">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
