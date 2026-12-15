import { readFile } from "node:fs/promises";

export default async function apply(client) {
  const content = await readFile(
    new URL("../document-templates/17-papel-timbrado-lumia.pdf", import.meta.url),
  );
  await client.query(
    `INSERT INTO clinic_documents (name, content_type, content, category, approved_template)
     VALUES ($1, 'application/pdf', $2, 'outros', true)`,
    ["Papel timbrado Lumia", content],
  );
}
