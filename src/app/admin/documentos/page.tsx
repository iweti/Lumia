import Link from "next/link";
import { redirect } from "next/navigation";
import { Download, Files, FileText, Printer, Search, Star } from "lucide-react";
import { AdminFrame, AdminTitle } from "@/components/admin-frame";
import { currentAdmin } from "@/lib/auth";
import { documentCategories, listDocuments } from "@/lib/documents";

export const metadata = { title: "Modelos de documentos" };

function searchableName(value: string) {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

export default async function DocumentsPage({
  searchParams,
}: PageProps<"/admin/documentos">) {
  const admin = await currentAdmin();
  if (!admin) redirect("/admin/login");

  const { arquivo, erro, busca, categoria, favoritos } = await searchParams;
  const documents = await listDocuments(admin.id);
  const selected = documents.find(({ id }) => id === arquivo);
  const search = typeof busca === "string" ? busca.trim().slice(0, 240) : "";
  const category =
    typeof categoria === "string" && documentCategories.has(categoria)
      ? categoria
      : "";
  const onlyFavorites = favoritos === "1";
  const query = searchableName(search);
  const visibleDocuments = documents.filter(
    (document) =>
      (!query || searchableName(document.name).includes(query)) &&
      (!category || document.category === category) &&
      (!onlyFavorites || document.favorite),
  );
  const groups = [
    {
      title: "Favoritos",
      documents: visibleDocuments.filter(({ favorite }) => favorite),
    },
    ...Array.from(documentCategories, ([value, title]) => ({
      title,
      documents: visibleDocuments.filter(
        ({ category, favorite }) => category === value && !favorite,
      ),
    })),
  ];

  const filters = new URLSearchParams();
  if (search) filters.set("busca", search);
  if (category) filters.set("categoria", category);
  if (onlyFavorites) filters.set("favoritos", "1");
  const updateContext = new URLSearchParams(filters);
  if (selected) updateContext.set("arquivo", selected.id);
  const updateAction =
    "/api/documents" + (updateContext.size ? "?" + updateContext : "");

  return (
    <AdminFrame section="documentos">
      <AdminTitle icon={<Files size={25} />}>
        <h1>Modelos de documentos</h1>
      </AdminTitle>
      {erro === "unavailable" && (
        <p className="alert error" role="alert">
          Não foi possível alterar o favorito. Tente novamente.
        </p>
      )}
      <div className="documents-grid">
        <section className="panel" aria-labelledby="saved-documents">
          <h2 id="saved-documents" className="document-section-title">
            <Files size={19} aria-hidden="true" /> Modelos aprovados
          </h2>
          <p className="document-hint document-catalog-note">
            Baixe o PDF para preencher no computador ou abra para imprimir. A
            dentista deve revisar o modelo e adaptá-lo ao atendimento. Guarde as
            cópias preenchidas no prontuário da clínica.
          </p>
          <form
            className="fields document-filters"
            method="get"
            action="/admin/documentos#saved-documents"
          >
            {selected && (
              <input type="hidden" name="arquivo" value={selected.id} />
            )}
            <label>
              Buscar por nome
              <input
                type="search"
                name="busca"
                defaultValue={search}
                maxLength={240}
              />
            </label>
            <label>
              Filtrar por categoria
              <select name="categoria" defaultValue={category}>
                <option value="">Todas as categorias</option>
                {Array.from(documentCategories, ([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <label className="document-checkbox">
              <input
                type="checkbox"
                name="favoritos"
                value="1"
                defaultChecked={onlyFavorites}
              />
              Somente favoritos
            </label>
            <div className="document-filter-actions">
              <button className="button outline" type="submit">
                <Search size={16} aria-hidden="true" /> Buscar
              </button>
              {filters.size > 0 && (
                <Link
                  className="text-link"
                  href="/admin/documentos#saved-documents"
                  prefetch={false}
                >
                  Limpar filtros
                </Link>
              )}
            </div>
          </form>
          {visibleDocuments.length === 0 ? (
            <p className="document-hint">
              Nenhum modelo corresponde aos filtros.
            </p>
          ) : (
            groups
              .filter(({ documents }) => documents.length)
              .map(({ title, documents }) => (
                <div className="document-group" key={title}>
                  <h3>{title}</h3>
                  <ul className="document-list">
                    {documents.map(({ id, name, category, favorite }) => {
                      const preview = new URLSearchParams(filters);
                      preview.set("arquivo", id);
                      return (
                        <li key={id} className="document-list-item">
                          <Link
                            href={"/admin/documentos?" + preview + "#previa"}
                            prefetch={false}
                            aria-current={
                              selected?.id === id ? "true" : undefined
                            }
                          >
                            <FileText size={18} aria-hidden="true" />
                            <span>
                              {name}
                              {favorite && (
                                <small>
                                  {documentCategories.get(category)}
                                </small>
                              )}
                            </span>
                          </Link>
                          <form method="post" action={updateAction}>
                            <input type="hidden" name="documentId" value={id} />
                            <button
                              className="document-favorite"
                              type="submit"
                              name="favorite"
                              value={favorite ? "0" : "1"}
                              aria-label={`Favorito: ${name}`}
                              aria-pressed={favorite}
                              title={
                                favorite
                                  ? "Remover dos favoritos"
                                  : "Adicionar aos favoritos"
                              }
                            >
                              <Star
                                size={19}
                                fill={favorite ? "currentColor" : "none"}
                                aria-hidden="true"
                              />
                            </button>
                          </form>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))
          )}
        </section>
        {selected ? (
          <section
            className="panel document-preview"
            id="previa"
            aria-labelledby="document-name"
          >
            <h2 id="document-name">{selected.name}</h2>
            <div className="document-sheet">
              <iframe
                src={"/api/documents/" + selected.id}
                title={"Prévia de " + selected.name}
              />
            </div>
            <div className="document-actions">
              <a
                href={"/api/documents/" + selected.id}
                download={selected.name + ".pdf"}
                className="button dark"
              >
                <Download size={17} aria-hidden="true" /> Baixar para preencher
              </a>
              <a
                href={"/api/documents/" + selected.id}
                target="_blank"
                rel="noopener"
                className="button outline"
              >
                <Printer size={17} aria-hidden="true" /> Abrir para imprimir
              </a>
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
            <h2 id="preview-title">Prévia do modelo</h2>
            <p>Selecione um modelo do catálogo para visualizar e imprimir.</p>
          </section>
        )}
      </div>
    </AdminFrame>
  );
}
