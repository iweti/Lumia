import type { NextRequest } from "next/server";
import { cookieName, logout } from "@/lib/auth";
import { cookieOptions, failure, sameOrigin, seeOther } from "@/lib/forms";

export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return failure(403, "origin");
  try {
    await logout(request.cookies.get(cookieName)?.value);
    const response = seeOther("/admin/login");
    response.cookies.set(cookieName, "", {
      ...cookieOptions(request),
      maxAge: 0,
    });
    return response;
  } catch {
    return failure(503, "unavailable");
  }
}
