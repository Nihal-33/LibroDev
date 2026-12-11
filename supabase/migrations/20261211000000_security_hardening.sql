-- Security Hardening Migration: Tighten RLS Policies & Prevent Role Escalation

-- 1. Prevent non-admin users from escalating their own role in public.users
CREATE OR REPLACE FUNCTION public.prevent_role_escalation()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.role IS DISTINCT FROM OLD.role AND NOT public.is_admin() THEN
        RAISE EXCEPTION 'Only administrators may modify account roles';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trg_prevent_role_escalation ON public.users;
CREATE TRIGGER trg_prevent_role_escalation
    BEFORE UPDATE ON public.users
    FOR EACH ROW
    EXECUTE FUNCTION public.prevent_role_escalation();

-- 2. Restrict public.users SELECT and UPDATE policies
DROP POLICY IF EXISTS "Public users can view all users" ON public.users;
CREATE POLICY "Users can view their own record or admins view all"
    ON public.users
    FOR SELECT
    USING (auth.uid() = id OR public.is_admin());

DROP POLICY IF EXISTS "Users can update their own data" ON public.users;
CREATE POLICY "Users can insert their own record"
    ON public.users
    FOR INSERT
    WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own non-privileged data"
    ON public.users
    FOR UPDATE
    USING (auth.uid() = id)
    WITH CHECK (auth.uid() = id);

-- 3. Restrict public.profiles SELECT (protects private goals & payment metadata)
DROP POLICY IF EXISTS "Public profiles can be viewed by all" ON public.profiles;
CREATE POLICY "Users can view own profile or admins view all"
    ON public.profiles
    FOR SELECT
    USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Users can insert their own profile"
    ON public.profiles
    FOR INSERT
    WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
CREATE POLICY "Users can update their own profile"
    ON public.profiles
    FOR UPDATE
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

-- 4. Tighten certificate write policies
DROP POLICY IF EXISTS "Admins or System service role can manage certificates" ON public.certificates;
CREATE POLICY "Users can insert own certificates"
    ON public.certificates
    FOR INSERT
    WITH CHECK (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Admins can update or delete certificates"
    ON public.certificates
    FOR UPDATE
    USING (public.is_admin());

CREATE POLICY "Admins can delete certificates"
    ON public.certificates
    FOR DELETE
    USING (public.is_admin());
