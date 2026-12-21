-- =============================================================================
-- Virelith Migration: Customer UPI ID column & Realtime Sync Enhancements
-- Safe & idempotent. Run in Supabase Dashboard SQL Editor.
-- =============================================================================

ALTER TABLE public.course_payments
  ADD COLUMN IF NOT EXISTS payer_upi_id TEXT DEFAULT '';

ALTER TABLE public.course_payments
  ADD COLUMN IF NOT EXISTS user_email TEXT DEFAULT '';

ALTER TABLE public.course_payments
  ADD COLUMN IF NOT EXISTS user_name TEXT DEFAULT '';

-- Keep course_payments, users, enrollments, and activity_logs in Realtime
DO $$
DECLARE
  tbl TEXT;
  tbls TEXT[] := ARRAY[
    'users',
    'profiles',
    'enrollments',
    'lesson_progress',
    'certificates',
    'course_payments',
    'bank_credit_alerts',
    'activity_logs'
  ];
BEGIN
  FOREACH tbl IN ARRAY tbls LOOP
    BEGIN
      EXECUTE format('ALTER PUBLICATION supabase_realtime ADD TABLE public.%I', tbl);
    EXCEPTION
      WHEN duplicate_object THEN NULL;
      WHEN undefined_table THEN NULL;
    END;
  END LOOP;
END $$;
