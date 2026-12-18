import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response(null, { status: 401 });
  }
  await db().query(
    "DELETE FROM appointments WHERE starts_at < agenda_retention_start()",
  );
  return new Response(null, { status: 204 });
}
