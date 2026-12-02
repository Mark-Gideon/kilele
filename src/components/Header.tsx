"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { useCart } from "@/lib/cart";
import { features, site } from "@/config/site";
import { waGeneral } from "@/lib/whatsapp";

const nav = [
  { href: "/market", label: "Market" },
  { href: "/market/planner", label: "Choma Planner" },
  { href: "/gardens", label: "Gardens" },
  { href: "/systems", label: "Systems" },
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "About" },
];

export function Header() {
  const pathname = usePathname();
  const { count, setOpen } = useCart();
  const [menu, setMenu] = useState(false);
  const links = features.drinksEnabled ? [...nav.slice(0, 2), { href: "/drinks", label: "Drinks 18+" }, ...nav.slice(2)] : nav;

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-cream/95 backdrop-blur">
      <div className="bg-primary-dark text-cream">
        <p className="container py-1.5 text-center text-xs sm:text-[13px]">
          Delivering to {site.serviceAreasShort.join(" · ")} ·{" "}
          <Link href="/club" className="font-semibold text-accent underline-offset-2 hover:underline">
            Join the Mbuzi Club
          </Link>
        </p>
      </div>
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label="Kilele Group home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => {
            const active = pathname === l.href || (l.href !== "/" && pathname.startsWith(l.href) && !(l.href === "/market" && pathname.startsWith("/market/planner")));
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-full px-3.5 py-2 text-[15px] font-medium transition hover:bg-primary/5 ${
                  active ? "text-primary" : "text-ink/80"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a href={waGeneral()} target="_blank" rel="noopener noreferrer" className="btn-primary hidden sm:inline-flex">
            Order on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-primary/5"
            aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6 text-primary" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20 8H6.2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="9" cy="20" r="1.4" />
              <circle cx="17" cy="20" r="1.4" />
            </svg>
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-bold text-primary-dark">
                {count}
              </span>
            )}
          </button>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-primary/5 lg:hidden"
            aria-expanded={menu}
            aria-controls="mobile-menu"
            aria-label="Menu"
            onClick={() => setMenu((m) => !m)}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6 text-primary" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {menu ? <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}
            </svg>
          </button>
        </div>
      </div>

      {menu && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-black/5 bg-cream lg:hidden">
          <ul className="container flex flex-col py-2">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setMenu(false)} className="block rounded-lg px-2 py-3 text-base font-medium text-ink hover:bg-primary/5">
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="py-2">
              <a href={waGeneral()} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
                Order on WhatsApp
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
