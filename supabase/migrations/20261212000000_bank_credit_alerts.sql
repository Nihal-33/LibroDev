-- Store verified incoming bank credit alerts (from Gmail IMAP / Android SMS Webhook)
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

ALTER TABLE public.bank_credit_alerts ENABLE ROW LEVEL SECURITY;

-- Strict RLS: only database admins or service role can view/manage observed bank alerts
DROP POLICY IF EXISTS "Admins manage bank credit alerts" ON public.bank_credit_alerts;
CREATE POLICY "Admins manage bank credit alerts"
    ON public.bank_credit_alerts
    FOR ALL
    USING (public.is_admin())
    WITH CHECK (public.is_admin());
