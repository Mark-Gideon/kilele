import { NextResponse } from "next/server";
import { DRINKS_COOKIE } from "@/lib/drinksAuth";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(DRINKS_COOKIE, "", { maxAge: 0, path: "/" });
  return res;
}
