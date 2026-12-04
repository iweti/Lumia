import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const { rows } = await db().query(
      "SELECT EXISTS (SELECT 1 FROM schema_migrations WHERE name = '001_initial.sql') AS ready",
    );
    if (!rows[0]?.ready) throw new Error("Migrations pendentes");
    return Response.json(
      { ok: true },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return Response.json(
      { ok: false },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
