ALTER TABLE appointments
  ALTER COLUMN name DROP NOT NULL,
  ADD CONSTRAINT active_appointment_requires_name
    CHECK (cancelled_at IS NOT NULL OR name IS NOT NULL);

CREATE FUNCTION clear_cancelled_patient_data() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  NEW.name := NULL;
  NEW.phone := NULL;
  RETURN NEW;
END;
$$;

CREATE TRIGGER clear_cancelled_patient_data
BEFORE INSERT OR UPDATE ON appointments
FOR EACH ROW WHEN (NEW.cancelled_at IS NOT NULL)
EXECUTE FUNCTION clear_cancelled_patient_data();

UPDATE appointments SET name = NULL, phone = NULL
WHERE cancelled_at IS NOT NULL;
