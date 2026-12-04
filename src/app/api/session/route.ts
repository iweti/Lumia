import type { NextRequest } from "next/server";
import { cookieName, login, sessionSeconds } from "@/lib/auth";
import {
  cookieOptions,
  failure,
  formFields,
  sameOrigin,
  seeOther,
} from "@/lib/forms";

export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return failure(403, "origin");
  const fields = await formFields(request);
  if (!fields) return failure(400, "invalid");
  const email = (fields.get("email") ?? "").trim().toLowerCase();
  const password = fields.get("password") ?? "";
  if (
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !password ||
    Buffer.byteLength(password) > 72 ||
    /[\0\r\n]/.test(password)
  ) {
    return seeOther("/admin/login?erro=invalid");
  }
  try {
    const ip =
      process.env.VERCEL === "1"
        ? request.headers.get("x-vercel-forwarded-for")
        : null;
    const result = await login(
      email,
      password,
      ip?.split(",")[0]?.trim() || "local",
    );
    if (result === "invalid" || result === "limited")
      return seeOther("/admin/login?erro=" + result);
    const response = seeOther("/admin/agenda");
    response.cookies.set(cookieName, result, {
      ...cookieOptions(request),
      maxAge: sessionSeconds,
    });
    return response;
  } catch {
    return seeOther("/admin/login?erro=unavailable");
  }
}
