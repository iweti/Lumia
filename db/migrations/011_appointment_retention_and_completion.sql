ALTER TABLE appointments ADD COLUMN completed boolean NOT NULL DEFAULT false;

-- On the 30th calendar day after an appointment, its retention ends.
CREATE FUNCTION agenda_retention_start() RETURNS timestamptz
LANGUAGE sql STABLE AS $$
  SELECT (((now() AT TIME ZONE 'America/Sao_Paulo')::date - 29)::timestamp
          AT TIME ZONE 'America/Sao_Paulo');
$$;

DELETE FROM appointments WHERE starts_at < agenda_retention_start();
