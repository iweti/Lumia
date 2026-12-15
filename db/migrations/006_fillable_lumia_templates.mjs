import { readFile } from "node:fs/promises";

const revisions = [
  ["01-ficha-de-anamnese.pdf", "Ficha de anamnese"],
  ["02-plano-e-evolucao-do-tratamento.pdf", "Plano e evolução do tratamento"],
  [
    "03-consentimento-odontologico-tcle.pdf",
    "Consentimento odontológico (TCLE)",
  ],
  ["04-solicitacao-de-exames.pdf", "Solicitação de exames"],
  ["05-declaracao-de-comparecimento.pdf", "Declaração de comparecimento"],
  ["06-orientacoes-pos-atendimento.pdf", "Orientações pós-atendimento"],
  [
    "07-protocolo-de-entrega-de-documentos.pdf",
    "Protocolo de entrega de documentos",
  ],
];

const additions = [
  [
    "08-exame-clinico-e-odontograma.pdf",
    "Exame clínico e odontograma",
    "fichas-clinicas",
  ],
  [
    "09-atestado-odontologico.pdf",
    "Atestado odontológico",
    "receitas-atestados",
  ],
  [
    "10-encaminhamento-odontologico.pdf",
    "Encaminhamento odontológico",
    "orientacoes",
  ],
  [
    "11-registro-de-exames-e-imagens.pdf",
    "Registro de exames e imagens",
    "exames-imagens",
  ],
  [
    "12-autorizacao-de-uso-de-imagem.pdf",
    "Autorização de uso de imagem",
    "termos-contratos",
  ],
  [
    "13-receituario-odontologico-simples.pdf",
    "Receituário odontológico simples",
    "receitas-atestados",
  ],
  [
    "14-orcamento-e-acordo-de-servicos.pdf",
    "Orçamento e acordo de prestação de serviços",
    "termos-contratos",
  ],
  [
    "15-registro-de-decisao-ou-alta.pdf",
    "Registro de decisão ou alta",
    "termos-contratos",
  ],
  [
    "16-relatorio-ou-parecer-odontologico.pdf",
    "Relatório ou parecer odontológico",
    "outros",
  ],
];

export const fillableTemplates = [...revisions, ...additions];

export default async function apply(client) {
  for (const [file, title] of revisions) {
    const content = await readFile(
      new URL(`../document-templates/${file}`, import.meta.url),
    );
    const result = await client.query(
      "UPDATE clinic_documents SET content = $1 WHERE name = $2 AND approved_template",
      [content, title],
    );
    if (result.rowCount !== 1)
      throw new Error(`Modelo original não identificado: ${title}`);
  }

  for (const [file, title, category] of additions) {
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
