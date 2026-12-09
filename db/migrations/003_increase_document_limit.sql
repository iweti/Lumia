ALTER TABLE clinic_documents
  DROP CONSTRAINT clinic_documents_content_check,
  ADD CONSTRAINT clinic_documents_content_check
    CHECK (octet_length(content) BETWEEN 1 AND 4400000);
