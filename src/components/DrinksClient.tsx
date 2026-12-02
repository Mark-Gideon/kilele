"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart";
import { normalisePhone } from "@/lib/format";

export function DrinkAddButton({ slug, name, price }: { slug: string; name: string; price: number }) {
  const { add } = useCart();
  return (
    <button
      type="button"
      className="btn-dark mt-3 w-full"
      onClick={() => add({ slug: `drink:${slug}`, name, unit: "item", unitPrice: price, quantity: 1 })}
    >
      Add to order
    </button>
  );
}

export function DrinksSignOut() {
  const router = useRouter();
  return (
    <button
      type="button"
      className="btn-outline text-primary"
      onClick={async () => {
        await fetch("/api/drinks/logout", { method: "POST" });
        router.push("/");
        router.refresh();
      }}
    >
      Sign out of Drinks
    </button>
  );
}

export function DrinksAccess({ legalAge }: { legalAge: number }) {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "register">("signin");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [pending, setPending] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (!normalisePhone(f.phone ?? "")) {
      setMsg("Enter a valid phone number.");
      return;
    }
    if (mode === "register" && f.pin !== f.pin2) {
      setMsg("The two PINs don't match.");
      return;
    }
    setBusy(true);
    setMsg("");
    const res = await fetch(`/api/drinks/${mode === "signin" ? "login" : "register"}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(f),
    });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) {
      setMsg(data.error ?? "Something went wrong.");
      return;
    }
    if (mode === "register" && data.status !== "verified") {
      setPending(true);
      return;
    }
    router.push("/drinks");
    router.refresh();
  }

  if (pending) {
    return (
      <div className="card p-8" role="status">
        <h2 className="text-2xl font-bold">Thanks — we&apos;re verifying your ID</h2>
        <p className="mt-2 text-muted">
          Our team checks every new drinks account before it can shop. We&apos;ll WhatsApp you once you&apos;re approved, then sign in with your phone number and PIN.
        </p>
      </div>
    );
  }

  return (
    <div className="card p-6 md:p-8">
      <div className="mb-6 flex gap-2" role="tablist" aria-label="Access options">
        <button type="button" role="tab" aria-selected={mode === "signin"} className={`chip ${mode === "signin" ? "chip-active" : ""}`} onClick={() => { setMode("signin"); setMsg(""); }}>
          Sign in
        </button>
        <button type="button" role="tab" aria-selected={mode === "register"} className={`chip ${mode === "register" ? "chip-active" : ""}`} onClick={() => { setMode("register"); setMsg(""); }}>
          Create verified account
        </button>
      </div>

      <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2" noValidate>
        {mode === "register" && (
          <>
            <div className="sm:col-span-2">
              <label htmlFor="fullName" className="label">Full name (as on your ID)</label>
              <input id="fullName" name="fullName" className="input" autoComplete="name" required />
            </div>
            <div>
              <label htmlFor="dob" className="label">Date of birth</label>
              <input id="dob" name="dob" type="date" className="input" required />
            </div>
            <div>
              <label htmlFor="idNumber" className="label">National ID / passport number</label>
              <input id="idNumber" name="idNumber" className="input" inputMode="numeric" required />
            </div>
          </>
        )}
        <div className={mode === "signin" ? "sm:col-span-2" : ""}>
          <label htmlFor="phone" className="label">Phone number</label>
          <input id="phone" name="phone" className="input" inputMode="tel" autoComplete="tel" placeholder="0712 345 678" required />
        </div>
        <div className={mode === "signin" ? "sm:col-span-2" : ""}>
          <label htmlFor="pin" className="label">{mode === "register" ? "Choose a 4–6 digit PIN" : "PIN"}</label>
          <input id="pin" name="pin" type="password" inputMode="numeric" autoComplete={mode === "register" ? "new-password" : "current-password"} className="input" required />
        </div>
        {mode === "register" && (
          <>
            <div>
              <label htmlFor="pin2" className="label">Confirm PIN</label>
              <input id="pin2" name="pin2" type="password" inputMode="numeric" autoComplete="new-password" className="input" required />
            </div>
            <label className="flex items-start gap-2 text-sm sm:col-span-2">
              <input type="checkbox" name="declaration" value="yes" className="mt-1 h-4 w-4" required />
              <span>
                I confirm I am {legalAge} or older, the details above are true, and I will show my ID to the rider at delivery. I agree to the{" "}
                <Link href="/policies/privacy" className="underline">privacy policy</Link>.
              </span>
            </label>
          </>
        )}
        {msg && <p className="text-sm font-semibold text-danger sm:col-span-2" role="alert">{msg}</p>}
        <button type="submit" className="btn-primary sm:col-span-2" disabled={busy}>
          {busy ? "Please wait…" : mode === "signin" ? "Sign in to Drinks" : "Create account"}
        </button>
      </form>
    </div>
  );
}
