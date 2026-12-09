import { db } from "./db";

export const maxDocumentBytes = 4_400_000;

const documentFormats = [
  { contentType: "application/pdf", signature: Buffer.from("%PDF-") },
  {
    contentType: "image/png",
    signature: Buffer.from("89504e470d0a1a0a", "hex"),
  },
  { contentType: "image/jpeg", signature: Buffer.from("ffd8ff", "hex") },
];

type ClinicDocument = {
  id: string;
  name: string;
  content_type: string;
};

export function validDocumentId(id: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
    id,
  );
}

export async function listDocuments() {
  const { rows } = await db().query<ClinicDocument>(
    "SELECT id, name, content_type FROM clinic_documents ORDER BY created_at DESC, id",
  );
  return rows;
}

export async function getDocument(id: string) {
  const { rows } = await db().query<ClinicDocument & { content: Buffer }>(
    "SELECT id, name, content_type, content FROM clinic_documents WHERE id = $1",
    [id],
  );
  return rows[0];
}

export async function addDocument(file: File) {
  if (file.size > maxDocumentBytes) return { error: "size" };
  const name = file.name.trim();
  if (!name || name.length > 240 || /[\0-\x1f\x7f/\\]/.test(name)) {
    return { error: "invalid" };
  }

  const content = Buffer.from(await file.arrayBuffer());
  const format = documentFormats.find(({ signature }) =>
    content.subarray(0, signature.length).equals(signature),
  );
  if (!format) return { error: "format" };

  const { rows } = await db().query<{ id: string }>(
    "INSERT INTO clinic_documents (name, content_type, content) VALUES ($1, $2, $3) RETURNING id",
    [name, format.contentType, content],
  );
  return { id: rows[0].id };
}

export async function removeDocument(id: string) {
  const result = await db().query(
    "DELETE FROM clinic_documents WHERE id = $1",
    [id],
  );
  return result.rowCount === 1;
}
