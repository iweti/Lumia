import type { NextRequest } from "next/server";
import { currentAdmin } from "@/lib/auth";
import {
  addDocument,
  maxDocumentBytes,
  removeDocument,
  validDocumentId,
} from "@/lib/documents";
import {
  failure,
  formFields,
  readFormBody,
  sameOrigin,
  seeOther,
} from "@/lib/forms";

const page = "/admin/documentos";

export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return failure(403, "origin");
  try {
    if (!(await currentAdmin())) return failure(401, "unauthenticated");

    const contentType = request.headers.get("content-type");
    if (contentType?.startsWith("multipart/form-data;")) {
      const body = await readFormBody(request, maxDocumentBytes + 16_384);
      if (!body) return seeOther(page + "?erro=size");
      const form = await new Response(body, {
        headers: { "Content-Type": contentType },
      })
        .formData()
        .catch(() => null);
      const file = form?.get("file");
      if (!(file instanceof File) || !file.size) {
        return seeOther(page + "?erro=invalid");
      }

      const result = await addDocument(file);
      if (result.error) return seeOther(page + "?erro=" + result.error);
      return seeOther(page + "?status=added&arquivo=" + result.id + "#previa");
    }

    const form = await formFields(request);
    const id = form?.get("remove") ?? "";
    if (!validDocumentId(id)) return seeOther(page + "?erro=invalid");
    const removed = await removeDocument(id);
    return seeOther(page + (removed ? "?status=removed" : "?erro=missing"));
  } catch {
    return seeOther(page + "?erro=unavailable");
  }
}
