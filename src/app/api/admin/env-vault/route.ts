import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_COOKIE_NAME, verifySignedAdminToken } from '@/lib/server-admin-auth';
import { createClient as createServerSupabase } from '@/lib/supabase/server';

interface EnvVaultItem {
  key: string;
  category: 'AI Assistant' | 'Admin Auth' | 'Database & Supabase' | 'UPI & Notifications' | 'SEO & Domain';
  scope: 'Server-Only Secret' | 'Server Config' | 'Public Config';
  configured: boolean;
  maskedValue: string;
}

function maskValue(raw: string | undefined, keepPrefix = 0, keepSuffix = 4): string {
  const val = raw?.trim();
  if (!val) return 'Not configured';
  if (val.length <= keepPrefix + keepSuffix + 2) {
    return `${'•'.repeat(Math.max(val.length, 6))} (${val.length} chars)`;
  }
  const head = keepPrefix > 0 ? val.slice(0, keepPrefix) : '';
  const tail = val.slice(-keepSuffix);
  return `${head}${'•'.repeat(8)}${tail} (${val.length} chars)`;
}

async function isAuthorizedAdmin(request: NextRequest): Promise<boolean> {
  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const verified = await verifySignedAdminToken(token);
  if (verified) return true;

  try {
    const supabase = await createServerSupabase();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user?.id) {
      const { data: dbUser } = await supabase
        .from('users')
        .select('role')
        .eq('id', user.id)
        .maybeSingle();
      if (dbUser?.role === 'admin') return true;
    }
  } catch {
    // Ignore
  }
  return false;
}

export async function GET(request: NextRequest) {
  const allowed = await isAuthorizedAdmin(request);
  if (!allowed) {
    return NextResponse.json(
      { error: 'Unauthorized: Admin access only' },
      { status: 401, headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' } }
    );
  }

  const nvidiaKey = process.env.NVIDIA_API_KEY?.trim();
  const geminiKey = (process.env.GEMINI_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY)?.trim();
  const openAiKey = (process.env.OPENAI_API_KEY || process.env.AI_GATEWAY_API_KEY)?.trim();
  const nvidiaModel = process.env.NVIDIA_MODEL?.trim() || 'qwen/qwen4-35b-a3b';

  const items: EnvVaultItem[] = [
    {
      key: 'NVIDIA_API_KEY',
      category: 'AI Assistant',
      scope: 'Server-Only Secret',
      configured: Boolean(nvidiaKey),
      maskedValue: maskValue(nvidiaKey, 6, 4),
    },
    {
      key: 'NVIDIA_MODEL',
      category: 'AI Assistant',
      scope: 'Server Config',
      configured: Boolean(nvidiaModel),
      maskedValue: nvidiaModel,
    },
    {
      key: 'GEMINI_API_KEY / OPENAI_API_KEY',
      category: 'AI Assistant',
      scope: 'Server-Only Secret',
      configured: Boolean(geminiKey || openAiKey),
      maskedValue: maskValue(geminiKey || openAiKey, 4, 4),
    },
    {
      key: 'ADMIN_USERNAME',
      category: 'Admin Auth',
      scope: 'Server-Only Secret',
      configured: Boolean(process.env.ADMIN_USERNAME?.trim()),
      maskedValue: maskValue(process.env.ADMIN_USERNAME, 2, 3),
    },
    {
      key: 'ADMIN_PASSWORD',
      category: 'Admin Auth',
      scope: 'Server-Only Secret',
      configured: Boolean(process.env.ADMIN_PASSWORD?.trim()),
      maskedValue: process.env.ADMIN_PASSWORD?.trim()
        ? `•••••••••••• (${process.env.ADMIN_PASSWORD.trim().length} chars)`
        : 'Not configured',
    },
    {
      key: 'ADMIN_SESSION_SECRET',
      category: 'Admin Auth',
      scope: 'Server-Only Secret',
      configured: Boolean(process.env.ADMIN_SESSION_SECRET?.trim()),
      maskedValue: process.env.ADMIN_SESSION_SECRET?.trim()
        ? `HMAC-SHA256 (${process.env.ADMIN_SESSION_SECRET.trim().length} chars)`
        : 'Not configured',
    },
    {
      key: 'SUPABASE_SERVICE_ROLE_KEY',
      category: 'Database & Supabase',
      scope: 'Server-Only Secret',
      configured: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()),
      maskedValue: maskValue(process.env.SUPABASE_SERVICE_ROLE_KEY, 4, 4),
    },
    {
      key: 'NEXT_PUBLIC_SUPABASE_URL',
      category: 'Database & Supabase',
      scope: 'Public Config',
      configured: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()),
      maskedValue: process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || 'Not configured',
    },
    {
      key: 'NTFY_TOPIC',
      category: 'UPI & Notifications',
      scope: 'Server-Only Secret',
      configured: Boolean(process.env.NTFY_TOPIC?.trim()),
      maskedValue: maskValue(process.env.NTFY_TOPIC, 3, 4),
    },
    {
      key: 'BANK_GMAIL_APP_PASS',
      category: 'UPI & Notifications',
      scope: 'Server-Only Secret',
      configured: Boolean(process.env.BANK_GMAIL_APP_PASS?.trim()),
      maskedValue: process.env.BANK_GMAIL_APP_PASS?.trim() ? '•••••••••••• (configured)' : 'Not configured',
    },
    {
      key: 'BANK_ALERT_SECRET',
      category: 'UPI & Notifications',
      scope: 'Server-Only Secret',
      configured: Boolean(process.env.BANK_ALERT_SECRET?.trim()),
      maskedValue: process.env.BANK_ALERT_SECRET?.trim()
        ? maskValue(process.env.BANK_ALERT_SECRET, 2, 3)
        : 'Not configured',
    },
    {
      key: 'NEXT_PUBLIC_SITE_URL',
      category: 'SEO & Domain',
      scope: 'Public Config',
      configured: Boolean(process.env.NEXT_PUBLIC_SITE_URL?.trim()),
      maskedValue: process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://virelith-edu.vercel.app (default)',
    },
  ];

  return NextResponse.json(
    {
      protectedPaths: [
        '/.env',
        '/.env.local',
        '/.env.production',
        '/.git/*',
        '/.vercel/*',
        '/package.json',
        '/src/*',
        '/supabase/*',
        '/viva_docs/*',
      ],
      items,
      checkedAt: new Date().toISOString(),
    },
    { headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate, private' } }
  );
}
