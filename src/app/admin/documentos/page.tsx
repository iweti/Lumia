import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Files, FileText, Plus, Printer, Upload } from "lucide-react";
import { AdminFrame, AdminTitle } from "@/components/admin-frame";
import { currentAdmin } from "@/lib/auth";
import { listDocuments, maxDocumentBytes } from "@/lib/documents";

export const metadata = { title: "Documentos" };
const documentLimit = (maxDocumentBytes / 1_000_000).toLocaleString("pt-BR") + " MB";

const errors = new Map([
  ["invalid", "Escolha um arquivo com um nome válido."],
  ["format", "Selecione um arquivo PDF, PNG ou JPG."],
  ["size", `O arquivo deve ter até ${documentLimit}.`],
  ["missing", "Este arquivo já foi removido."],
  ["unavailable", "Não foi possível salvar a alteração. Tente novamente."],
]);
const notices = new Map([
  ["added", "Arquivo adicionado."],
  ["removed", "Arquivo removido."],
]);

export default async function DocumentsPage({
  searchParams,
}: PageProps<"/admin/documentos">) {
  if (!(await currentAdmin())) redirect("/admin/login");

  const { arquivo, erro, status } = await searchParams;
  const documents = await listDocuments();
  const selected = documents.find(({ id }) => id === arquivo);
  const error = typeof erro === "string" ? errors.get(erro) : undefined;
  const notice = typeof status === "string" ? notices.get(status) : undefined;

  return (
    <AdminFrame>
      <AdminTitle icon={<Files size={25} />}>
        <h1>Documentos</h1>
      </AdminTitle>
      {error && (
        <p className="alert error" role="alert">
          {error}
        </p>
      )}
      {notice && (
        <p className="alert success" role="status">
          {notice}
        </p>
      )}
      <div className="documents-grid">
        <div className="documents-sidebar">
          <section className="panel" aria-labelledby="add-document">
            <h2 id="add-document" className="document-section-title">
              <Upload size={19} aria-hidden="true" /> Adicionar arquivo
            </h2>
            <form
              className="fields"
              action="/api/documents"
              method="post"
              encType="multipart/form-data"
            >
              <label>
                Arquivo
                <input
                  type="file"
                  name="file"
                  className="document-upload"
                  accept=".pdf,.png,.jpg,.jpeg"
                  aria-describedby="document-formats"
                  required
                />
              </label>
              <p id="document-formats" className="document-hint">
                PDF, PNG ou JPG de até {documentLimit}.
              </p>
              <button type="submit" className="button dark">
                <Plus size={17} aria-hidden="true" /> Adicionar arquivo
              </button>
            </form>
          </section>
          <section className="panel" aria-labelledby="saved-documents">
            <h2 id="saved-documents" className="document-section-title">
              <Files size={19} aria-hidden="true" /> Arquivos salvos
            </h2>
            {documents.length ? (
              <ul className="document-list">
                {documents.map(({ id, name }) => (
                  <li key={id}>
                    <Link
                      href={"/admin/documentos?arquivo=" + id + "#previa"}
                      prefetch={false}
                      aria-current={selected?.id === id ? "true" : undefined}
                    >
                      <FileText size={18} aria-hidden="true" /> {name}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="document-hint">Nenhum arquivo adicionado.</p>
            )}
          </section>
        </div>
        {selected ? (
          <section
            className="panel document-preview"
            id="previa"
            aria-labelledby="document-name"
          >
            <h2 id="document-name">{selected.name}</h2>
            <div className="document-sheet">
              {selected.content_type === "application/pdf" ? (
                <iframe
                  src={"/api/documents/" + selected.id}
                  title={"Prévia de " + selected.name}
                />
              ) : (
                <Image
                  src={"/api/documents/" + selected.id}
                  alt={"Prévia de " + selected.name}
                  fill
                  unoptimized
                />
              )}
            </div>
            <div className="document-actions">
              <a
                href={"/api/documents/" + selected.id}
                target="_blank"
                rel="noopener"
                className="button outline"
              >
                <Printer size={17} aria-hidden="true" /> Abrir para imprimir
              </a>
              <details className="entry-actions">
                <summary>Remover arquivo</summary>
                <form method="post" action="/api/documents">
                  <input type="hidden" name="remove" value={selected.id} />
                  <button type="submit" className="button danger">
                    Confirmar remoção
                  </button>
                </form>
              </details>
            </div>
          </section>
        ) : (
          <section
            className="panel document-placeholder"
            aria-labelledby="preview-title"
          >
            <span className="admin-symbol" aria-hidden="true">
              <FileText size={30} />
            </span>
            <h2 id="preview-title">Prévia do documento</h2>
            <p>
              {documents.length
                ? "Selecione um arquivo salvo para visualizar e imprimir."
                : "Adicione um arquivo para visualizar a prévia aqui."}
            </p>
          </section>
        )}
      </div>
    </AdminFrame>
  );
}
