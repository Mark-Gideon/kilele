"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { kes } from "@/lib/format";
import { waLink } from "@/lib/whatsapp";

type Status = {
  orderNo: string;
  status: string;
  items: string[];
  total: number;
  dueNow: number;
  slot: string;
  batchId: string;
};

const steps = [
  { id: "received", label: "Order received" },
  { id: "paid", label: "Payment / deposit received" },
  { id: "confirmed", label: "Weight confirmed" },
  { id: "dispatched", label: "Out for delivery" },
  { id: "delivered", label: "Delivered" },
];

function stepIndex(status: string) {
  switch (status) {
    case "paid":
    case "deposit_paid":
      return 1;
    case "confirmed":
      return 2;
    case "dispatched":
      return 3;
    case "delivered":
      return 4;
    default:
      return 0;
  }
}

export function OrderStatus({ orderNo }: { orderNo: string }) {
  const [data, setData] = useState<Status | null>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch(`/api/orders/${encodeURIComponent(orderNo)}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => alive && setData(d))
      .catch(() => alive && setMissing(true));
    return () => {
      alive = false;
    };
  }, [orderNo]);

  if (missing) {
    return (
      <div className="card p-8">
        <h1 className="text-2xl font-bold">Order {orderNo}</h1>
        <p className="mt-2 text-muted">We couldn&apos;t find this order online. If you ordered on WhatsApp, we&apos;ll confirm it there.</p>
        <a href={waLink(`Hello Kilele! Could you check on my order ${orderNo}?`)} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5">
          Ask on WhatsApp
        </a>
      </div>
    );
  }

  if (!data) return <div className="card p-8 text-muted">Loading order…</div>;

  const idx = stepIndex(data.status);
  const failed = data.status === "payment_failed";

  return (
    <div className="card p-8">
      <p className="eyebrow">Order {data.orderNo}</p>
      <h1 className="mt-1 text-3xl font-bold">{failed ? "Payment not completed" : idx >= 1 ? "Asante! Your order is in." : "Order received"}</h1>
      <p className="mt-2 text-muted">Delivery: {data.slot}</p>

      <ol className="mt-6 space-y-3" aria-label="Order progress">
        {steps.map((s, i) => (
          <li key={s.id} className="flex items-center gap-3">
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${i <= idx && !failed ? "bg-primary text-cream" : "bg-sand text-muted"}`}
              aria-hidden="true"
            >
              {i + 1}
            </span>
            <span className={i <= idx && !failed ? "font-semibold" : "text-muted"}>
              {s.label}
              {i <= idx && !failed && <span className="sr-only"> (done)</span>}
            </span>
          </li>
        ))}
      </ol>

      <h2 className="mt-8 text-lg font-bold">Items</h2>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
        {data.items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
      <p className="mt-4 font-semibold">Estimated total: {kes(data.total)}</p>
      {failed && (
        <a href={waLink(`Hello Kilele! My M-Pesa payment for order ${data.orderNo} didn't go through. Can you help?`)} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5">
          Finish on WhatsApp
        </a>
      )}
      <p className="mt-6 text-sm text-muted">
        Questions? <a className="underline" href={waLink(`Hello Kilele! A question about order ${data.orderNo}.`)} target="_blank" rel="noopener noreferrer">WhatsApp us</a> with your order number.
      </p>
    </div>
  );
}

export function OrderLookup() {
  const router = useRouter();
  const [recent, setRecent] = useState<{ orderNo: string; summary: string }[]>([]);
  useEffect(() => {
    try {
      setRecent(JSON.parse(localStorage.getItem("kilele-orders") ?? "[]"));
    } catch {
      /* ignore */
    }
  }, []);
  return (
    <div className="mt-6 space-y-6">
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          const v = String(new FormData(e.currentTarget).get("no") ?? "").trim().toUpperCase();
          if (v) router.push(`/order/${encodeURIComponent(v)}`);
        }}
      >
        <label htmlFor="order-no" className="sr-only">Order number</label>
        <input id="order-no" name="no" className="input" placeholder="Order number" />
        <button className="btn-dark" type="submit">Track</button>
      </form>
      {recent.length > 0 && (
        <div>
          <h2 className="mb-2 text-lg font-bold">Recent orders on this device</h2>
          <ul className="space-y-2">
            {recent.map((r) => (
              <li key={r.orderNo}>
                <Link href={`/order/${r.orderNo}`} className="card block p-4 hover:ring-primary/30">
                  <span className="font-semibold">{r.orderNo}</span>
                  <span className="block truncate text-sm text-muted">{r.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
