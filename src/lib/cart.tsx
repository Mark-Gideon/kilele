"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { CartLine } from "@/lib/order";

type CartState = {
  lines: CartLine[];
  count: number;
  add: (line: Omit<CartLine, "id">) => void;
  update: (id: string, quantity: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  open: boolean;
  setOpen: (v: boolean) => void;
  clubDiscount: number;
  setClubDiscount: (pct: number) => void;
};

const CartContext = createContext<CartState | null>(null);
const KEY = "kilele-cart-v1";
const CLUB_KEY = "kilele-club-discount";

const lineId = (l: Omit<CartLine, "id">) => `${l.slug}:${JSON.stringify(l.options ?? {})}`;

function safeGet(key: string) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}
function safeSet(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* storage unavailable — cart still works for this visit */
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  const [clubDiscount, setClubDiscountState] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const raw = safeGet(KEY);
    if (raw) {
      try {
        setLines(JSON.parse(raw));
      } catch {
        /* ignore corrupt cart */
      }
    }
    const d = Number(safeGet(CLUB_KEY) ?? 0);
    if (d > 0) setClubDiscountState(d);
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) safeSet(KEY, JSON.stringify(lines));
  }, [lines, loaded]);

  const add = useCallback((l: Omit<CartLine, "id">) => {
    const id = lineId(l);
    setLines((prev) => {
      const existing = prev.find((x) => x.id === id);
      if (existing) return prev.map((x) => (x.id === id ? { ...x, quantity: x.quantity + l.quantity } : x));
      return [...prev, { ...l, id }];
    });
    setOpen(true);
  }, []);

  const update = useCallback((id: string, quantity: number) => {
    setLines((prev) => (quantity <= 0 ? prev.filter((x) => x.id !== id) : prev.map((x) => (x.id === id ? { ...x, quantity } : x))));
  }, []);

  const remove = useCallback((id: string) => setLines((prev) => prev.filter((x) => x.id !== id)), []);
  const clear = useCallback(() => setLines([]), []);
  const setClubDiscount = useCallback((pct: number) => {
    setClubDiscountState(pct);
    safeSet(CLUB_KEY, String(pct));
  }, []);

  const value = useMemo(
    () => ({
      lines,
      count: lines.reduce((s, l) => s + (l.unit === "kg" ? 1 : l.quantity), 0),
      add,
      update,
      remove,
      clear,
      open,
      setOpen,
      clubDiscount,
      setClubDiscount,
    }),
    [lines, add, update, remove, clear, open, clubDiscount, setClubDiscount]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
