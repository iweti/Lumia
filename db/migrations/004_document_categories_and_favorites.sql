ALTER TABLE clinic_documents
  ADD COLUMN category text NOT NULL DEFAULT 'sem-categoria',
  ADD CONSTRAINT clinic_documents_category_check CHECK (category IN (
    'sem-categoria', 'fichas-clinicas', 'termos-contratos', 'exames-imagens',
    'receitas-atestados', 'orientacoes', 'outros'
  ));

CREATE TABLE clinic_document_favorites (
  admin_id uuid NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE,
  document_id uuid NOT NULL REFERENCES clinic_documents(id) ON DELETE CASCADE,
  PRIMARY KEY (admin_id, document_id)
);

CREATE INDEX clinic_document_favorites_document_idx
  ON clinic_document_favorites (document_id);
