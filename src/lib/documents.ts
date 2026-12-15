import { db } from "./db";

export const documentCategories = new Map([
  ["fichas-clinicas", "Fichas clínicas e planos de tratamento"],
  ["termos-contratos", "Termos, autorizações e contratos"],
  ["exames-imagens", "Exames e imagens"],
  ["receitas-atestados", "Receitas, atestados e declarações"],
  ["orientacoes", "Orientações e encaminhamentos"],
  ["outros", "Papelaria, relatórios e protocolos"],
]);

export function validDocumentId(id: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
    id,
  );
}

export async function listDocuments(adminId: string) {
  const { rows } = await db().query<{
    id: string;
    name: string;
    category: string;
    favorite: boolean;
  }>(
    `SELECT d.id, d.name, d.category, f.document_id IS NOT NULL AS favorite
     FROM clinic_documents d
     LEFT JOIN clinic_document_favorites f ON f.document_id = d.id AND f.admin_id = $1
     WHERE d.approved_template
     ORDER BY d.name, d.id`,
    [adminId],
  );
  return rows;
}

export async function getDocument(id: string) {
  const { rows } = await db().query<{ name: string; content: Buffer }>(
    "SELECT name, content FROM clinic_documents WHERE id = $1 AND approved_template",
    [id],
  );
  return rows[0];
}

export async function setDocumentFavorite(
  adminId: string,
  id: string,
  favorite: boolean,
) {
  await db().query(
    favorite
      ? `INSERT INTO clinic_document_favorites (admin_id, document_id)
         SELECT $1, id FROM clinic_documents WHERE id = $2 AND approved_template FOR KEY SHARE
         ON CONFLICT DO NOTHING`
      : `DELETE FROM clinic_document_favorites f USING clinic_documents d
         WHERE f.admin_id = $1 AND f.document_id = $2 AND f.document_id = d.id AND d.approved_template`,
    [adminId, id],
  );
}
