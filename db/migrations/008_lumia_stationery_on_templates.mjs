import { readFile } from "node:fs/promises";
import { fillableTemplates } from "./006_fillable_lumia_templates.mjs";

export default async function apply(client) {
  for (const [file, title] of fillableTemplates) {
    const content = await readFile(
      new URL(`../document-templates/${file}`, import.meta.url),
    );
    const { rowCount } = await client.query(
      "UPDATE clinic_documents SET content = $1 WHERE name = $2 AND approved_template",
      [content, title],
    );
    if (rowCount !== 1) throw new Error(`Modelo não identificado: ${title}`);
  }
}
