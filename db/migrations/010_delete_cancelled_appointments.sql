-- Older app instances can still mark a row as cancelled during deployment.
CREATE FUNCTION delete_cancelled_appointment() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  DELETE FROM appointments WHERE id = NEW.id;
  RETURN NULL;
END;
$$;

CREATE TRIGGER delete_cancelled_appointment
AFTER INSERT OR UPDATE ON appointments
FOR EACH ROW WHEN (NEW.cancelled_at IS NOT NULL)
EXECUTE FUNCTION delete_cancelled_appointment();

DELETE FROM appointments WHERE cancelled_at IS NOT NULL;
