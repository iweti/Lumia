import type { NextRequest } from "next/server";
import { currentAdmin } from "@/lib/auth";
import { setDocumentFavorite, validDocumentId } from "@/lib/documents";
import { failure, formFields, sameOrigin, seeOther } from "@/lib/forms";

const page = "/admin/documentos";

export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return failure(403, "origin");
  try {
    const admin = await currentAdmin();
    if (!admin) return failure(401, "unauthenticated");

    if (
      !request.headers
        .get("content-type")
        ?.startsWith("application/x-www-form-urlencoded")
    ) {
      return failure(415, "favorites_only");
    }

    const form = await formFields(request);
    const id = form?.get("documentId") ?? "";
    const favorite = form?.get("favorite");
    if (!validDocumentId(id) || (favorite !== "1" && favorite !== "0")) {
      return failure(400, "invalid_favorite");
    }
    await setDocumentFavorite(admin.id, id, favorite === "1");
    const query = new URLSearchParams();
    for (const key of ["busca", "categoria", "favoritos", "arquivo"]) {
      const value = request.nextUrl.searchParams.get(key);
      if (value) query.set(key, value.slice(0, 240));
    }
    return seeOther(
      page + (query.size ? "?" + query : "") + "#saved-documents",
    );
  } catch {
    return seeOther(page + "?erro=unavailable");
  }
}
