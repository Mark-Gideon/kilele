import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const b = (await req.json().catch(() => ({}))) as Record<string, string>;
  const row = {
    division: ["systems", "market", "gardens", "general"].includes(b.division) ? b.division : "general",
    name: String(b.name ?? "").slice(0, 100),
    phone: String(b.phone ?? "").slice(0, 30),
    business: String(b.business ?? "").slice(0, 100) || null,
    project: String(b.project ?? "").slice(0, 60) || null,
    message: String(b.message ?? "").slice(0, 2000),
  };
  if (!row.name || !row.phone || !row.message) return NextResponse.json({ error: "Missing fields" }, { status: 400 });

  const db = supabaseAdmin();
  if (!db) {
    console.info("[enquiry]", row);
    return NextResponse.json({ ok: true });
  }
  const { error } = await db.from("enquiries").insert(row);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
