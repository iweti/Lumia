import { NextRequest, NextResponse } from "next/server";

export function sameOrigin(request: NextRequest) {
  const origin = process.env.APP_ORIGIN || request.nextUrl.origin;
  return request.headers.get("origin") === origin;
}

export async function readFormBody(request: Request, limit: number) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const chunks: Uint8Array[] = [];
  let length = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    length += value.length;
    if (length > limit) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return Buffer.concat(chunks, length);
}

export async function formFields(request: NextRequest) {
  if (
    !request.headers
      .get("content-type")
      ?.startsWith("application/x-www-form-urlencoded")
  )
    return null;
  const buffer = await readFormBody(request, 4096);
  return buffer ? new URLSearchParams(new TextDecoder().decode(buffer)) : null;
}

export function seeOther(path: string) {
  return new NextResponse(null, {
    status: 303,
    headers: { Location: path, "Cache-Control": "no-store" },
  });
}

export function failure(status: number, error: string) {
  return NextResponse.json(
    { error },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

export function cookieOptions(request: NextRequest) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure:
      process.env.VERCEL === "1" ||
      (process.env.APP_ORIGIN || request.nextUrl.origin).startsWith("https:"),
    path: "/",
  };
}
