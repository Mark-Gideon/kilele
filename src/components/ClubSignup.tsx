"use client";

import Link from "next/link";
import { useState } from "react";
import { clubOffer } from "@/config/site";
import { normalisePhone } from "@/lib/format";
import { useCart } from "@/lib/cart";

export function ClubSignup({ dark = false, source = "site" }: { dark?: boolean; source?: string }) {
  const { setClubDiscount } = useCart();
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [code, setCode] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const phone = normalisePhone(String(form.get("phone") ?? ""));
    if (!phone) {
      setError("Please enter a valid Safaricom/Airtel number, e.g. 0712 345 678.");
      return;
    }
    if (!form.get("consent")) {
      setError("Please agree to receive drop alerts so we can message you.");
      return;
    }
    setError("");
    setState("sending");
    try {
      const res = await fetch("/api/club", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          phone,
          neighbourhood: form.get("neighbourhood"),
          ref: new URLSearchParams(window.location.search).get("ref") ?? undefined,
          source,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong");
      setCode(data.referralCode);
      setClubDiscount(clubOffer.rewardPercent);
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setState("error");
    }
  }

  const text = dark ? "text-cream" : "text-ink";

  if (state === "done") {
    return (
      <div className={`rounded-card p-6 ${dark ? "bg-white/10" : "bg-white ring-1 ring-black/5"}`} role="status">
        <p className={`text-xl font-bold ${dark ? "text-cream" : "text-primary"}`}>Karibu to the Mbuzi Club!</p>
        <p className={`mt-2 ${text}`}>
          Your {clubOffer.reward} is saved and applies automatically at checkout. We&apos;ll WhatsApp you before every drop.
        </p>
        {code && (
          <p className={`mt-3 text-sm ${text}`}>
            Invite neighbours with your link:{" "}
            <code className="rounded bg-black/10 px-1.5 py-0.5">kilelegroup.co.ke/club?ref={code}</code>
          </p>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3 sm:grid-cols-2" noValidate>
      <div>
        <label htmlFor={`club-name-${source}`} className={`label ${text}`}>Name</label>
        <input id={`club-name-${source}`} name="name" className="input" autoComplete="given-name" placeholder="Your first name" />
      </div>
      <div>
        <label htmlFor={`club-phone-${source}`} className={`label ${text}`}>WhatsApp number</label>
        <input id={`club-phone-${source}`} name="phone" className="input" inputMode="tel" autoComplete="tel" placeholder="0712 345 678" required />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`club-hood-${source}`} className={`label ${text}`}>Neighbourhood</label>
        <select id={`club-hood-${source}`} name="neighbourhood" className="input" defaultValue={clubOffer.neighbourhoods[0]}>
          {clubOffer.neighbourhoods.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </div>
      <label className={`flex items-start gap-2 text-sm sm:col-span-2 ${text}`}>
        <input type="checkbox" name="consent" className="mt-1 h-4 w-4" />
        <span>
          I agree to receive Saturday Drop alerts on WhatsApp and accept the{" "}
          <Link href="/policies/privacy" className="underline">privacy policy</Link>. Unsubscribe any time.
        </span>
      </label>
      {error && (
        <p className="text-sm font-semibold text-danger sm:col-span-2" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="btn-primary sm:col-span-2" disabled={state === "sending"}>
        {state === "sending" ? "Joining…" : `Join & get ${clubOffer.reward}`}
      </button>
    </form>
  );
}
