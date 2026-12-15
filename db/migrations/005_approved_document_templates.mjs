import { readFile } from "node:fs/promises";

const templates = [
  ["01-ficha-de-anamnese.pdf", "Ficha de anamnese", "fichas-clinicas"],
  [
    "02-plano-e-evolucao-do-tratamento.pdf",
    "Plano e evolução do tratamento",
    "fichas-clinicas",
  ],
  [
    "03-consentimento-odontologico-tcle.pdf",
    "Consentimento odontológico (TCLE)",
    "termos-contratos",
  ],
  ["04-solicitacao-de-exames.pdf", "Solicitação de exames", "exames-imagens"],
  [
    "05-declaracao-de-comparecimento.pdf",
    "Declaração de comparecimento",
    "receitas-atestados",
  ],
  [
    "06-orientacoes-pos-atendimento.pdf",
    "Orientações pós-atendimento",
    "orientacoes",
  ],
  [
    "07-protocolo-de-entrega-de-documentos.pdf",
    "Protocolo de entrega de documentos",
    "outros",
  ],
];

export default async function apply(client) {
  await client.query(`
    ALTER TABLE clinic_documents
      ADD COLUMN approved_template boolean NOT NULL DEFAULT false,
      ADD CONSTRAINT clinic_documents_template_pdf_check
        CHECK (NOT approved_template OR content_type = 'application/pdf')
  `);

  for (const [file, title, category] of templates) {
    const content = await readFile(
      new URL(`../document-templates/${file}`, import.meta.url),
    );
    await client.query(
      `INSERT INTO clinic_documents (name, content_type, content, category, approved_template)
       VALUES ($1, 'application/pdf', $2, $3, true)`,
      [title, content, category],
    );
  }
}
