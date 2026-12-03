"use client";

import { useState } from "react";
import { waLink } from "@/lib/whatsapp";

/** Contact / quote form. Sends to /api/enquiries and offers a WhatsApp copy. */
export function QuoteForm({ division = "systems" }: { division?: "systems" | "market" | "gardens" | "general" }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [wa, setWa] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setState("sending");
    const text = `Hello Kilele${division === "systems" ? " Digital Solutions" : ""}! I'm ${f.name}${f.business ? ` from ${f.business}` : ""}. ${f.project ? `Project: ${f.project}. ` : ""}${f.message}`;
    setWa(waLink(text));
    const res = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...f, division }),
    }).catch(() => null);
    setState(res?.ok ? "done" : "error");
  }

  if (state === "done" || state === "error") {
    return (
      <div className="rounded-card bg-white p-6 text-ink" role="status">
        <p className="text-xl font-bold text-primary">{state === "done" ? "Asante — message received." : "We couldn't send that online."}</p>
        <p className="mt-2 text-muted">For a faster reply, send it on WhatsApp too.</p>
        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4">Send on WhatsApp</a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-4 rounded-card bg-white p-6 text-ink sm:grid-cols-2">
      <div>
        <label htmlFor="q-name" className="label">Name</label>
        <input id="q-name" name="name" className="input" required autoComplete="name" />
      </div>
      <div>
        <label htmlFor="q-phone" className="label">Phone / WhatsApp</label>
        <input id="q-phone" name="phone" className="input" required inputMode="tel" autoComplete="tel" />
      </div>
      {division === "systems" && (
        <>
          <div>
            <label htmlFor="q-business" className="label">Business</label>
            <input id="q-business" name="business" className="input" autoComplete="organization" />
          </div>
          <div>
            <label htmlFor="q-project" className="label">Project type</label>
            <select id="q-project" name="project" className="input">
              <option>Website</option>
              <option>Web application</option>
              <option>Business system</option>
              <option>Client portal</option>
              <option>Custom software</option>
              <option>Care Plan (maintenance)</option>
              <option>Not sure yet</option>
            </select>
          </div>
        </>
      )}
      <div className="sm:col-span-2">
        <label htmlFor="q-message" className="label">Message</label>
        <textarea id="q-message" name="message" rows={4} className="input" required placeholder={division === "systems" ? "What do you need, and by when?" : "How can we help?"} />
      </div>
      <button className="btn-primary sm:col-span-2" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
