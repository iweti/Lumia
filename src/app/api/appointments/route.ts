import type { NextRequest } from "next/server";
import { cookieName, currentAdmin } from "@/lib/auth";
import { saveAppointment, today, validDay } from "@/lib/agenda";
import { failure, formFields, sameOrigin, seeOther } from "@/lib/forms";

export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return failure(403, "origin");
  try {
    const cookie = request.cookies.get(cookieName)?.value;
    if (!cookie || !(await currentAdmin(cookie)))
      return failure(401, "unauthenticated");
    const fields = await formFields(request);
    if (!fields) return failure(400, "invalid");
    const day = fields.get("day") ?? "";
    const returnDay = fields.get("returnDay") ?? "";
    const result = validDay(day)
      ? await saveAppointment(fields, day)
      : { error: "invalid", status: 400 };
    if (request.headers.get("accept") === "application/json") {
      return result.error
        ? failure(result.status, result.error)
        : Response.json({ ok: true });
    }

    const operation = fields.get("operation");
    const creationError = result.error && operation === "create";
    const fallbackDay = creationError && validDay(day) ? day : returnDay;
    const query = new URLSearchParams({
      dia: result.day ?? (validDay(fallbackDay) ? fallbackDay : today()),
    });
    if (result.error) query.set("erro", result.error);
    else query.set("status", operation ?? "create");
    return seeOther(
      (creationError ? "/admin/agendamento?" : "/admin/agenda?") + query,
    );
  } catch {
    return failure(503, "unavailable");
  }
}
