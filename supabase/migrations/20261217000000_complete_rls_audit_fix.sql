-- ============================================================================
-- VIRELITH COMPLETE SECURITY & RLS AUDIT FIX MIGRATION
-- Fixes all `rls_disabled_in_public` alerts, blocks anonymous Supabase REST
-- reads/writes, enforces strict user ownership, and hardens SQL triggers.
-- Safe & idempotent: can be run multiple times in Supabase SQL Editor.
-- ============================================================================

-- 0. Ensure payment tables exist with strict RLS
CREATE TABLE IF NOT EXISTS public.course_payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    course_id TEXT NOT NULL,
    course_slug TEXT NOT NULL,
    amount_inr NUMERIC NOT NULL CHECK (amount_inr > 0),
    upi_id TEXT DEFAULT '',
    utr_number TEXT UNIQUE NOT NULL,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'verified', 'rejected')),
    paid_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.bank_credit_alerts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    utr_number TEXT UNIQUE NOT NULL,
    amount_inr NUMERIC NOT NULL CHECK (amount_inr > 0),
    sender TEXT DEFAULT '',
    source TEXT DEFAULT 'sms_webhook',
    raw_snippet TEXT DEFAULT '',
    claimed_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
    observed_at TIMESTAMPTZ DEFAULT now()
);

-- 1. Force-enable Row-Level Security on EVERY table in schema `public`
DO $$
DECLARE
    tbl RECORD;
BEGIN
    FOR tbl IN
        SELECT tablename
        FROM pg_tables
        WHERE schemaname = 'public'
    LOOP
        EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', tbl.tablename);
    END LOOP;
END $$;

-- 2. Harden helper and trigger functions with explicit search_path = public
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.users
        WHERE id = auth.uid() AND role = 'admin'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

CREATE OR REPLACE FUNCTION public.prevent_role_escalation()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.role IS DISTINCT FROM OLD.role AND NOT public.is_admin() THEN
        RAISE EXCEPTION 'Only administrators may modify account roles';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

DROP TRIGGER IF EXISTS trg_prevent_role_escalation ON public.users;
CREATE TRIGGER trg_prevent_role_escalation
    BEFORE UPDATE ON public.users
    FOR EACH ROW
    EXECUTE FUNCTION public.prevent_role_escalation();

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.users (id, full_name, email, avatar_url, role)
    VALUES (
        new.id,
        COALESCE(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', ''),
        new.email,
        COALESCE(new.raw_user_meta_data->>'avatar_url', ''),
        'student'
    )
    ON CONFLICT (id) DO NOTHING;

    INSERT INTO public.profiles (user_id)
    VALUES (new.id)
    ON CONFLICT (user_id) DO NOTHING;

    RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

CREATE OR REPLACE FUNCTION public.calculate_enrollment_progress()
RETURNS TRIGGER AS $$
DECLARE
    v_course_id UUID;
    v_total_lessons INTEGER;
    v_completed_lessons INTEGER;
    v_progress NUMERIC;
BEGIN
    SELECT m.course_id INTO v_course_id
    FROM public.lessons l
    JOIN public.modules m ON l.module_id = m.id
    WHERE l.id = COALESCE(new.lesson_id, old.lesson_id);

    IF v_course_id IS NULL THEN
        RETURN COALESCE(new, old);
    END IF;

    SELECT count(l.id) INTO v_total_lessons
    FROM public.lessons l
    JOIN public.modules m ON l.module_id = m.id
    WHERE m.course_id = v_course_id;

    IF v_total_lessons = 0 THEN
        RETURN COALESCE(new, old);
    END IF;

    SELECT count(lp.id) INTO v_completed_lessons
    FROM public.lesson_progress lp
    JOIN public.lessons l ON lp.lesson_id = l.id
    JOIN public.modules m ON l.module_id = m.id
    WHERE m.course_id = v_course_id
      AND lp.user_id = COALESCE(new.user_id, old.user_id)
      AND lp.completed = true;

    v_progress := ROUND((v_completed_lessons::NUMERIC / v_total_lessons::NUMERIC) * 100, 2);

    INSERT INTO public.enrollments (user_id, course_id, progress, completed)
    VALUES (COALESCE(new.user_id, old.user_id), v_course_id, v_progress, (v_progress = 100.0))
    ON CONFLICT (user_id, course_id)
    DO UPDATE SET
        progress = EXCLUDED.progress,
        completed = (EXCLUDED.progress = 100.0);

    RETURN COALESCE(new, old);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- 3. Drop ALL existing permissive/legacy policies across every public table
DO $$
DECLARE
    pol RECORD;
BEGIN
    FOR pol IN
        SELECT schemaname, tablename, policyname
        FROM pg_policies
        WHERE schemaname = 'public'
    LOOP
        EXECUTE format('DROP POLICY IF EXISTS %I ON %I.%I;', pol.policyname, pol.schemaname, pol.tablename);
    END LOOP;
END $$;

-- 4. Strict User PII Policies (`public.users`, `public.profiles`)
CREATE POLICY "users_select_own_or_admin" ON public.users
    FOR SELECT USING (auth.uid() = id OR public.is_admin());
CREATE POLICY "users_insert_own" ON public.users
    FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "users_update_own_or_admin" ON public.users
    FOR UPDATE USING (auth.uid() = id OR public.is_admin())
    WITH CHECK (auth.uid() = id OR public.is_admin());
CREATE POLICY "users_delete_admin_only" ON public.users
    FOR DELETE USING (public.is_admin());

CREATE POLICY "profiles_select_own_or_admin" ON public.profiles
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());
CREATE POLICY "profiles_insert_own" ON public.profiles
    FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "profiles_update_own_or_admin" ON public.profiles
    FOR UPDATE USING (auth.uid() = user_id OR public.is_admin())
    WITH CHECK (auth.uid() = user_id OR public.is_admin());
CREATE POLICY "profiles_delete_admin_only" ON public.profiles
    FOR DELETE USING (public.is_admin());

-- 5. Strict Authenticated-Only Curriculum Policies (no anonymous scraping!)
CREATE POLICY "courses_select_auth" ON public.courses
    FOR SELECT USING (auth.role() = 'authenticated' AND (status = 'published' OR public.is_admin()));
CREATE POLICY "courses_admin_write" ON public.courses
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "modules_select_auth" ON public.modules
    FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "modules_admin_write" ON public.modules
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "lessons_select_auth" ON public.lessons
    FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "lessons_admin_write" ON public.lessons
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "examples_select_auth" ON public.examples
    FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "examples_admin_write" ON public.examples
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "quizzes_select_auth" ON public.quizzes
    FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "quizzes_admin_write" ON public.quizzes
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "questions_select_auth" ON public.questions
    FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "questions_admin_write" ON public.questions
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "challenges_select_auth" ON public.coding_challenges
    FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "challenges_admin_write" ON public.coding_challenges
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "projects_select_auth" ON public.projects
    FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "projects_admin_write" ON public.projects
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "achievements_select_auth" ON public.achievements
    FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "achievements_admin_write" ON public.achievements
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- 6. Strict Student Activity Policies (Own Rows + Admin Only)
CREATE POLICY "enrollments_select_own_or_admin" ON public.enrollments
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());
CREATE POLICY "enrollments_insert_own_or_admin" ON public.enrollments
    FOR INSERT WITH CHECK (auth.uid() = user_id OR public.is_admin());
CREATE POLICY "enrollments_update_own_or_admin" ON public.enrollments
    FOR UPDATE USING (auth.uid() = user_id OR public.is_admin())
    WITH CHECK (auth.uid() = user_id OR public.is_admin());
CREATE POLICY "enrollments_delete_admin_only" ON public.enrollments
    FOR DELETE USING (public.is_admin());

CREATE POLICY "progress_own_or_admin" ON public.lesson_progress
    FOR ALL USING (auth.uid() = user_id OR public.is_admin())
    WITH CHECK (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "bookmarks_own_or_admin" ON public.bookmarks
    FOR ALL USING (auth.uid() = user_id OR public.is_admin())
    WITH CHECK (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "certificates_select_own_or_admin" ON public.certificates
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());
CREATE POLICY "certificates_insert_own_or_admin" ON public.certificates
    FOR INSERT WITH CHECK (auth.uid() = user_id OR public.is_admin());
CREATE POLICY "certificates_update_admin_only" ON public.certificates
    FOR UPDATE USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "certificates_delete_admin_only" ON public.certificates
    FOR DELETE USING (public.is_admin());

CREATE POLICY "user_achievements_own_or_admin" ON public.user_achievements
    FOR ALL USING (auth.uid() = user_id OR public.is_admin())
    WITH CHECK (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "notifications_select_own_or_admin" ON public.notifications
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());
CREATE POLICY "notifications_update_own_or_admin" ON public.notifications
    FOR UPDATE USING (auth.uid() = user_id OR public.is_admin())
    WITH CHECK (auth.uid() = user_id OR public.is_admin());
CREATE POLICY "notifications_insert_admin_only" ON public.notifications
    FOR INSERT WITH CHECK (public.is_admin());
CREATE POLICY "notifications_delete_admin_only" ON public.notifications
    FOR DELETE USING (public.is_admin());

-- 7. Strict Payment & Bank Alert Policies
CREATE POLICY "course_payments_select_own_or_admin" ON public.course_payments
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());
CREATE POLICY "course_payments_write_admin_only" ON public.course_payments
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "bank_credit_alerts_admin_only" ON public.bank_credit_alerts
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());
