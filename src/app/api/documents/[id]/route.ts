import { currentAdmin } from "@/lib/auth";
import { getDocument, validDocumentId } from "@/lib/documents";
import { failure } from "@/lib/forms";

export async function GET(
  _request: Request,
  { params }: RouteContext<"/api/documents/[id]">,
) {
  try {
    if (!(await currentAdmin())) return failure(401, "unauthenticated");

    const { id } = await params;
    const document = validDocumentId(id) ? await getDocument(id) : null;
    if (!document) return failure(404, "missing");

    const filename = encodeURIComponent(document.name + ".pdf").replace(
      /['()*]/g,
      (character) => "%" + character.charCodeAt(0).toString(16).toUpperCase(),
    );
    return new Response(new Uint8Array(document.content), {
      headers: {
        "Cache-Control": "private, no-store",
        "Content-Disposition": "inline; filename*=UTF-8''" + filename,
        "Content-Length": String(document.content.length),
        "Content-Security-Policy": "frame-ancestors 'self'",
        "Content-Type": "application/pdf",
        "Cross-Origin-Resource-Policy": "same-origin",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return failure(503, "unavailable");
  }
}
