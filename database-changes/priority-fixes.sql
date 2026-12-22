-- OJT priority fixes: REVIEW AND TEST BEFORE RUNNING ON PRODUCTION.
-- Run once as the database owner. This is an additive audit installation and a deletion safety constraint.
BEGIN;

CREATE TABLE ojt_private.ojt_audit_log (
  audit_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  occurred_at timestamptz NOT NULL DEFAULT clock_timestamp(),
  transaction_id bigint NOT NULL DEFAULT txid_current(),
  actor_id uuid,
  actor_role text,
  table_name text NOT NULL,
  operation text NOT NULL CHECK (operation IN ('INSERT', 'UPDATE', 'DELETE')),
  old_data jsonb,
  new_data jsonb
);
ALTER TABLE ojt_private.ojt_audit_log ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE ojt_private.ojt_audit_log FROM PUBLIC, anon, authenticated;
REVOKE ALL ON SEQUENCE ojt_private.ojt_audit_log_audit_id_seq FROM PUBLIC, anon, authenticated;
CREATE INDEX ojt_audit_record_trainee_idx
  ON ojt_private.ojt_audit_log ((old_data->>'trainee_id'))
  WHERE table_name = 'ojt_records' AND operation = 'DELETE';
CREATE INDEX ojt_audit_occurred_idx ON ojt_private.ojt_audit_log (occurred_at DESC);

CREATE FUNCTION ojt_private.ojt_capture_audit()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $audit$
DECLARE
  caller_id uuid := auth.uid();
  caller_role text;
  before_row jsonb;
  after_row jsonb;
BEGIN
  IF TG_OP <> 'INSERT' THEN before_row := to_jsonb(OLD); END IF;
  IF TG_OP <> 'DELETE' THEN after_row := to_jsonb(NEW); END IF;
  IF TG_OP = 'UPDATE' AND before_row IS NOT DISTINCT FROM after_row THEN RETURN NEW; END IF;
  SELECT role::text INTO caller_role FROM public.ojt_profiles WHERE user_id = caller_id;
  INSERT INTO ojt_private.ojt_audit_log
    (actor_id, actor_role, table_name, operation, old_data, new_data)
  VALUES (caller_id, caller_role, TG_TABLE_NAME, TG_OP, before_row, after_row);
  IF TG_OP = 'DELETE' THEN RETURN OLD; END IF;
  RETURN NEW;
END;
$audit$;
REVOKE ALL ON FUNCTION ojt_private.ojt_capture_audit() FROM PUBLIC, anon, authenticated;

-- An RPC can remove children before removing the trainee in the same transaction.
-- Check both live records and the transactional audit of previously deleted formal records.
CREATE FUNCTION ojt_private.ojt_protect_trainee_delete()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $guard$
BEGIN
  IF EXISTS (SELECT 1 FROM public.ojt_records r WHERE r.trainee_id = OLD.id)
     OR EXISTS (
       SELECT 1 FROM ojt_private.ojt_audit_log a
       WHERE a.table_name = 'ojt_records' AND a.operation = 'DELETE'
         AND a.old_data->>'trainee_id' = OLD.id::text
     ) THEN
    RAISE EXCEPTION USING ERRCODE = '23503',
      MESSAGE = 'Cannot remove a trainee with formal OJT records; archive the trainee instead.';
  END IF;
  RETURN OLD;
END;
$guard$;
REVOKE ALL ON FUNCTION ojt_private.ojt_protect_trainee_delete() FROM PUBLIC, anon, authenticated;

-- Capture official business changes, not passwords, activation tokens, or private drafts.
DO $install$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'ojt_trainees', 'ojt_instructors', 'ojt_profiles', 'ojt_assignments',
    'ojt_assignment_periods', 'ojt_records', 'ojt_supervisor_comments',
    'ojt_events', 'ojt_shifts', 'ojt_settings'
  ] LOOP
    EXECUTE format('CREATE TRIGGER ojt_capture_audit AFTER INSERT OR UPDATE OR DELETE ON public.%I FOR EACH ROW EXECUTE FUNCTION ojt_private.ojt_capture_audit()', t);
  END LOOP;
END;
$install$;

ALTER TABLE public.ojt_records
  DROP CONSTRAINT ojt_records_trainee_id_fkey,
  ADD CONSTRAINT ojt_records_trainee_id_fkey
    FOREIGN KEY (trainee_id) REFERENCES public.ojt_trainees(id) ON DELETE RESTRICT;
CREATE TRIGGER ojt_protect_trainee_delete
  BEFORE DELETE ON public.ojt_trainees
  FOR EACH ROW EXECUTE FUNCTION ojt_private.ojt_protect_trainee_delete();

COMMIT;
